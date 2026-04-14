import os
import logging
from typing import Dict, List, Optional
import pymysql
import json

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

try:
    from typesense import Client
    TYPESENSE_AVAILABLE = True
except ImportError:
    TYPESENSE_AVAILABLE = False
    logger.warning("Typesense not available, using database search fallback")


class SearchService:
    def __init__(self):
        self.typesense_available = TYPESENSE_AVAILABLE
        self.collection_name = 'articles'
        
        if self.typesense_available:
            try:
                self.api_key = os.getenv('TYPESENSE_API_KEY', 'xyz')
                self.nodes = [{
                    'host': os.getenv('TYPESENSE_HOST', 'localhost'),
                    'port': os.getenv('TYPESENSE_PORT', '8108'),
                    'protocol': 'http'
                }]
                self.client = Client({
                    'api_key': self.api_key,
                    'nodes': self.nodes,
                    'connection_timeout_seconds': 2
                })
                self._initialize_collection()
                logger.info("Typesense initialized successfully")
            except Exception as e:
                logger.warning(f"Typesense initialization failed: {e}, using database search")
                self.typesense_available = False
        
        self.db_config = {
            'host': os.getenv('DB_HOST', '49.233.10.199'),
            'port': int(os.getenv('DB_PORT', 3306)),
            'user': os.getenv('DB_USER', 'nextai'),
            'password': os.getenv('DB_PASSWORD', '100200'),
            'database': os.getenv('DB_NAME', 'xoffen_db'),
            'charset': 'utf8mb4'
        }
    
    def _get_db_connection(self):
        return pymysql.connect(**self.db_config)
    
    def _initialize_collection(self):
        if not self.typesense_available:
            return
            
        try:
            collections = self.client.collections.retrieve()
            collection_names = [c['name'] for c in collections]
            
            if self.collection_name not in collection_names:
                schema = {
                    'name': self.collection_name,
                    'fields': [
                        {'name': 'id', 'type': 'string'},
                        {'name': 'title_zh', 'type': 'string'},
                        {'name': 'title_en', 'type': 'string'},
                        {'name': 'content_zh', 'type': 'string'},
                        {'name': 'content_en', 'type': 'string'},
                        {'name': 'summary_zh', 'type': 'string'},
                        {'name': 'summary_en', 'type': 'string'},
                        {'name': 'category', 'type': 'string'},
                        {'name': 'author', 'type': 'string'},
                        {'name': 'publish_date', 'type': 'int64'},
                        {'name': 'view_count', 'type': 'int32'},
                        {'name': 'like_count', 'type': 'int32'},
                        {'name': 'share_count', 'type': 'int32'},
                        {'name': 'tags', 'type': 'string[]'},
                        {'name': 'keywords', 'type': 'string[]'}
                    ],
                    'default_sorting_field': 'publish_date'
                }
                self.client.collections.create(schema)
                logger.info(f"Created Typesense collection: {self.collection_name}")
            else:
                logger.info(f"Typesense collection already exists: {self.collection_name}")
        except Exception as e:
            logger.error(f"Failed to initialize Typesense collection: {e}")
            self.typesense_available = False
    
    def _search_database(self, query: str, page: int = 1, per_page: int = 20) -> Dict:
        try:
            conn = self._get_db_connection()
            cursor = conn.cursor(pymysql.cursors.DictCursor)
            
            offset = (page - 1) * per_page
            
            sql = """
                SELECT 
                    id, title_zh, title_en, summary_zh, summary_en,
                    author, publish_date, view_count, category_id
                FROM articles 
                WHERE 
                    title_zh LIKE %s OR 
                    title_en LIKE %s OR 
                    summary_zh LIKE %s OR 
                    summary_en LIKE %s OR
                    content_zh LIKE %s OR
                    content_en LIKE %s
                ORDER BY publish_date DESC
                LIMIT %s OFFSET %s
            """
            
            search_term = f"%{query}%"
            cursor.execute(sql, (search_term,) * 6 + (per_page, offset))
            results = cursor.fetchall()
            
            count_sql = """
                SELECT COUNT(*) as total FROM articles 
                WHERE 
                    title_zh LIKE %s OR 
                    title_en LIKE %s OR 
                    summary_zh LIKE %s OR 
                    summary_en LIKE %s OR
                    content_zh LIKE %s OR
                    content_en LIKE %s
            """
            cursor.execute(count_sql, (search_term,) * 6)
            total = cursor.fetchone()['total']
            
            cursor.close()
            conn.close()
            
            articles = []
            for row in results:
                articles.append({
                    'id': str(row['id']),
                    'title_zh': row['title_zh'],
                    'title_en': row['title_en'],
                    'summary_zh': row['summary_zh'],
                    'summary_en': row['summary_en'],
                    'category': str(row['category_id']) if row['category_id'] else None,
                    'author': row['author'],
                    'publish_date': int(row['publish_date'].timestamp()) if row['publish_date'] else 0,
                    'view_count': row['view_count'] or 0,
                    'like_count': 0,
                    'share_count': 0,
                    'tags': [],
                    'keywords': [],
                    'score': 1
                })
            
            return {
                'success': True,
                'query': query,
                'page': page,
                'per_page': per_page,
                'total': total,
                'pages': (total + per_page - 1) // per_page,
                'articles': articles
            }
        except Exception as e:
            logger.error(f"Database search error: {e}")
            return {
                'success': False,
                'error': str(e),
                'articles': []
            }
    
    def search(
        self,
        query: str,
        page: int = 1,
        per_page: int = 20,
        filters: Optional[Dict] = None
    ) -> Dict:
        if not self.typesense_available:
            logger.info("Using database search fallback")
            return self._search_database(query, page, per_page)
        
        try:
            search_params = {
                'q': query,
                'query_by': 'title_zh,title_en,content_zh,content_en,summary_zh,summary_en,tags,keywords',
                'page': page,
                'per_page': per_page,
                'sort_by': 'publish_date:desc'
            }
            
            if filters:
                filter_str = self._build_filter_string(filters)
                if filter_str:
                    search_params['filter_by'] = filter_str
            
            results = self.client.collections[self.collection_name].documents.search(search_params)
            
            articles = []
            for hit in results.get('hits', []):
                doc = hit.get('document', {})
                articles.append({
                    'id': doc.get('id'),
                    'title_zh': doc.get('title_zh'),
                    'title_en': doc.get('title_en'),
                    'summary_zh': doc.get('summary_zh'),
                    'summary_en': doc.get('summary_en'),
                    'category': doc.get('category'),
                    'author': doc.get('author'),
                    'publish_date': doc.get('publish_date'),
                    'view_count': doc.get('view_count', 0),
                    'like_count': doc.get('like_count', 0),
                    'share_count': doc.get('share_count', 0),
                    'tags': doc.get('tags', []),
                    'keywords': doc.get('keywords', []),
                    'score': hit.get('text_match', 0)
                })
            
            return {
                'success': True,
                'query': query,
                'page': page,
                'per_page': per_page,
                'total': results.get('found', 0),
                'pages': results.get('total_pages', 0),
                'articles': articles
            }
        except Exception as e:
            logger.error(f"Typesense search error: {e}, falling back to database")
            return self._search_database(query, page, per_page)
    
    def get_suggestions(self, query: str, limit: int = 5) -> Dict:
        if not self.typesense_available:
            return {
                'success': True,
                'query': query,
                'suggestions': []
            }
        
        try:
            search_params = {
                'q': query,
                'query_by': 'title_zh,title_en,tags',
                'per_page': limit,
                'prefix': 'true',
                'exhaustive_search': 'true'
            }
            
            results = self.client.collections[self.collection_name].documents.search(search_params)
            
            suggestions = []
            for hit in results.get('hits', []):
                doc = hit.get('document', {})
                suggestions.append({
                    'id': doc.get('id'),
                    'title_zh': doc.get('title_zh'),
                    'title_en': doc.get('title_en'),
                    'category': doc.get('category')
                })
            
            return {
                'success': True,
                'query': query,
                'suggestions': suggestions
            }
        except Exception as e:
            logger.error(f"Suggestions error: {e}")
            return {
                'success': False,
                'error': str(e),
                'suggestions': []
            }
    
    def index_article(self, article: Dict) -> Dict:
        if not self.typesense_available:
            return {
                'success': True,
                'message': 'Typesense not available, article not indexed'
            }
        
        try:
            doc = {
                'id': str(article.get('id')),
                'title_zh': article.get('title_zh', ''),
                'title_en': article.get('title_en', ''),
                'content_zh': article.get('content_zh', ''),
                'content_en': article.get('content_en', ''),
                'summary_zh': article.get('summary_zh', ''),
                'summary_en': article.get('summary_en', ''),
                'category': article.get('category', ''),
                'author': article.get('author', ''),
                'publish_date': int(article.get('publish_date', 0)),
                'view_count': article.get('view_count', 0),
                'like_count': article.get('like_count', 0),
                'share_count': article.get('share_count', 0),
                'tags': article.get('tags', []),
                'keywords': article.get('keywords', [])
            }
            
            self.client.collections[self.collection_name].documents.upsert(doc)
            
            logger.info(f"Indexed article: {article.get('id')}")
            return {
                'success': True,
                'message': 'Article indexed successfully'
            }
        except Exception as e:
            logger.error(f"Index article error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def index_batch(self, articles: List[Dict]) -> Dict:
        if not self.typesense_available:
            return {
                'success': True,
                'message': 'Typesense not available, articles not indexed'
            }
        
        try:
            docs = []
            for article in articles:
                doc = {
                    'id': str(article.get('id')),
                    'title_zh': article.get('title_zh', ''),
                    'title_en': article.get('title_en', ''),
                    'content_zh': article.get('content_zh', ''),
                    'content_en': article.get('content_en', ''),
                    'summary_zh': article.get('summary_zh', ''),
                    'summary_en': article.get('summary_en', ''),
                    'category': article.get('category', ''),
                    'author': article.get('author', ''),
                    'publish_date': int(article.get('publish_date', 0)),
                    'view_count': article.get('view_count', 0),
                    'like_count': article.get('like_count', 0),
                    'share_count': article.get('share_count', 0),
                    'tags': article.get('tags', []),
                    'keywords': article.get('keywords', [])
                }
                docs.append(doc)
            
            self.client.collections[self.collection_name].documents.import_(docs)
            
            logger.info(f"Indexed {len(articles)} articles")
            return {
                'success': True,
                'message': f'{len(articles)} articles indexed successfully'
            }
        except Exception as e:
            logger.error(f"Index batch error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def _build_filter_string(self, filters: Dict) -> str:
        filter_parts = []
        
        if 'category' in filters:
            filter_parts.append(f"category:={filters['category']}")
        
        if 'author' in filters:
            filter_parts.append(f"author:={filters['author']}")
        
        if 'date_from' in filters:
            filter_parts.append(f"publish_date:={filters['date_from']}")
        
        if 'date_to' in filters:
            filter_parts.append(f"publish_date:={filters['date_to']}")
        
        return ' && '.join(filter_parts)
