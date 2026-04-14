"""
数据同步服务：从 MySQL 同步数据到 Typesense
支持全量同步和增量同步
"""

import os
import logging
import time
from datetime import datetime, timedelta
from typing import Dict, List, Optional
import pymysql
import pymysql.cursors

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class DataSyncService:
    def __init__(self):
        self.db_config = {
            'host': os.getenv('DB_HOST', '49.233.10.199'),
            'port': int(os.getenv('DB_PORT', 3306)),
            'user': os.getenv('DB_USER', 'nextai'),
            'password': os.getenv('DB_PASSWORD', '100200'),
            'database': os.getenv('DB_NAME', 'xoffen_db'),
            'charset': 'utf8mb4'
        }
        
        self.typesense_config = {
            'host': os.getenv('TYPESENSE_HOST', 'localhost'),
            'port': os.getenv('TYPESENSE_PORT', '8108'),
            'api_key': os.getenv('TYPESENSE_API_KEY', 'xyz'),
            'protocol': 'http'
        }
        
        self.collection_name = 'articles'
        self._init_typesense()
    
    def _init_typesense(self):
        """初始化 Typesense 客户端"""
        try:
            from typesense import Client
            self.client = Client({
                'api_key': self.typesense_config['api_key'],
                'nodes': [{
                    'host': self.typesense_config['host'],
                    'port': self.typesense_config['port'],
                    'protocol': self.typesense_config['protocol']
                }],
                'connection_timeout_seconds': 2
            })
            logger.info("Typesense client initialized successfully")
        except Exception as e:
            logger.error(f"Failed to initialize Typesense client: {e}")
            self.client = None
    
    def _get_db_connection(self):
        """获取数据库连接"""
        return pymysql.connect(**self.db_config)
    
    def _create_collection(self):
        """创建 Typesense collection"""
        if not self.client:
            logger.error("Typesense client not initialized")
            return False
        
        try:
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
                    {'name': 'updated_at', 'type': 'int64'},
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
            return True
        except Exception as e:
            if 'already exists' in str(e):
                logger.info(f"Collection {self.collection_name} already exists")
                return True
            logger.error(f"Failed to create collection: {e}")
            return False
    
    def _article_to_document(self, article: Dict) -> Dict:
        """将数据库文章转换为 Typesense 文档"""
        return {
            'id': str(article['id']),
            'title_zh': article.get('title_zh', '') or '',
            'title_en': article.get('title_en', '') or '',
            'content_zh': article.get('content_zh', '') or '',
            'content_en': article.get('content_en', '') or '',
            'summary_zh': article.get('summary_zh', '') or '',
            'summary_en': article.get('summary_en', '') or '',
            'category': str(article.get('category_id', '')) or '',
            'author': article.get('author', '') or '',
            'publish_date': int(article['publish_date'].timestamp()) if article.get('publish_date') else 0,
            'updated_at': int(article['updated_at'].timestamp()) if article.get('updated_at') else 0,
            'view_count': article.get('view_count', 0) or 0,
            'like_count': article.get('like_count', 0) or 0,
            'share_count': article.get('share_count', 0) or 0,
            'tags': article.get('tags', []) or [],
            'keywords': self._parse_keywords(article.get('keywords', ''))
        }
    
    def _parse_keywords(self, keywords_str: str) -> List[str]:
        """解析关键词字符串为列表"""
        if not keywords_str:
            return []
        
        if isinstance(keywords_str, str):
            return [k.strip() for k in keywords_str.split(',') if k.strip()]
        
        return []
    
    def full_sync(self, batch_size: int = 100) -> Dict:
        """全量同步：同步所有文章到 Typesense"""
        logger.info("Starting full sync...")
        
        if not self.client:
            return {'success': False, 'error': 'Typesense client not initialized'}
        
        if not self._create_collection():
            return {'success': False, 'error': 'Failed to create collection'}
        
        try:
            conn = self._get_db_connection()
            cursor = conn.cursor(pymysql.cursors.DictCursor)
            
            cursor.execute("SELECT COUNT(*) as total FROM articles")
            total = cursor.fetchone()['total']
            
            logger.info(f"Total articles to sync: {total}")
            
            synced_count = 0
            failed_count = 0
            offset = 0
            
            while offset < total:
                cursor.execute("""
                    SELECT 
                        id, title_zh, title_en, content_zh, content_en,
                        summary_zh, summary_en, category_id, author,
                        publish_date, updated_at, view_count, like_count,
                        share_count, keywords
                    FROM articles
                    ORDER BY id
                    LIMIT %s OFFSET %s
                """, (batch_size, offset))
                
                articles = cursor.fetchall()
                
                if not articles:
                    break
                
                docs = []
                for article in articles:
                    try:
                        doc = self._article_to_document(article)
                        docs.append(doc)
                    except Exception as e:
                        logger.error(f"Failed to convert article {article['id']}: {e}")
                        failed_count += 1
                
                if docs:
                    try:
                        self.client.collections[self.collection_name].documents.import_(docs)
                        synced_count += len(docs)
                        logger.info(f"Synced {synced_count}/{total} articles")
                    except Exception as e:
                        logger.error(f"Failed to import batch: {e}")
                        failed_count += len(docs)
                
                offset += batch_size
                time.sleep(0.1)
            
            cursor.close()
            conn.close()
            
            result = {
                'success': True,
                'total': total,
                'synced': synced_count,
                'failed': failed_count,
                'timestamp': datetime.utcnow().isoformat()
            }
            
            logger.info(f"Full sync completed: {result}")
            return result
            
        except Exception as e:
            logger.error(f"Full sync failed: {e}")
            return {'success': False, 'error': str(e)}
    
    def incremental_sync(self, hours: int = 1) -> Dict:
        """增量同步：同步最近 N 小时内更新的文章"""
        logger.info(f"Starting incremental sync (last {hours} hours)...")
        
        if not self.client:
            return {'success': False, 'error': 'Typesense client not initialized'}
        
        try:
            conn = self._get_db_connection()
            cursor = conn.cursor(pymysql.cursors.DictCursor)
            
            since = datetime.utcnow() - timedelta(hours=hours)
            
            cursor.execute("""
                SELECT 
                    id, title_zh, title_en, content_zh, content_en,
                    summary_zh, summary_en, category_id, author,
                    publish_date, updated_at, view_count, like_count,
                    share_count, keywords
                FROM articles
                WHERE updated_at >= %s
                ORDER BY updated_at DESC
            """, (since,))
            
            articles = cursor.fetchall()
            
            if not articles:
                logger.info("No articles to sync")
                return {
                    'success': True,
                    'synced': 0,
                    'message': 'No articles updated in the last {} hours'.format(hours)
                }
            
            docs = []
            for article in articles:
                try:
                    doc = self._article_to_document(article)
                    docs.append(doc)
                except Exception as e:
                    logger.error(f"Failed to convert article {article['id']}: {e}")
            
            if docs:
                self.client.collections[self.collection_name].documents.import_(docs)
            
            cursor.close()
            conn.close()
            
            result = {
                'success': True,
                'synced': len(docs),
                'hours': hours,
                'timestamp': datetime.utcnow().isoformat()
            }
            
            logger.info(f"Incremental sync completed: {result}")
            return result
            
        except Exception as e:
            logger.error(f"Incremental sync failed: {e}")
            return {'success': False, 'error': str(e)}
    
    def sync_single_article(self, article_id: int) -> Dict:
        """同步单篇文章"""
        logger.info(f"Syncing article {article_id}...")
        
        if not self.client:
            return {'success': False, 'error': 'Typesense client not initialized'}
        
        try:
            conn = self._get_db_connection()
            cursor = conn.cursor(pymysql.cursors.DictCursor)
            
            cursor.execute("""
                SELECT 
                    id, title_zh, title_en, content_zh, content_en,
                    summary_zh, summary_en, category_id, author,
                    publish_date, updated_at, view_count, like_count,
                    share_count, keywords
                FROM articles
                WHERE id = %s
            """, (article_id,))
            
            article = cursor.fetchone()
            cursor.close()
            conn.close()
            
            if not article:
                return {'success': False, 'error': 'Article not found'}
            
            doc = self._article_to_document(article)
            self.client.collections[self.collection_name].documents.upsert(doc)
            
            logger.info(f"Article {article_id} synced successfully")
            return {'success': True, 'article_id': article_id}
            
        except Exception as e:
            logger.error(f"Failed to sync article {article_id}: {e}")
            return {'success': False, 'error': str(e)}
    
    def get_sync_status(self) -> Dict:
        """获取同步状态"""
        try:
            conn = self._get_db_connection()
            cursor = conn.cursor(pymysql.cursors.DictCursor)
            
            cursor.execute("SELECT COUNT(*) as total FROM articles")
            db_total = cursor.fetchone()['total']
            
            cursor.execute("""
                SELECT MAX(updated_at) as last_update 
                FROM articles
            """)
            last_update = cursor.fetchone()['last_update']
            
            cursor.close()
            conn.close()
            
            typesense_count = 0
            if self.client:
                try:
                    collection = self.client.collections[self.collection_name].retrieve()
                    typesense_count = collection.get('num_documents', 0)
                except:
                    pass
            
            return {
                'success': True,
                'database': {
                    'total_articles': db_total,
                    'last_update': last_update.isoformat() if last_update else None
                },
                'typesense': {
                    'indexed_articles': typesense_count,
                    'status': 'connected' if self.client else 'disconnected'
                },
                'sync_needed': db_total > typesense_count
            }
            
        except Exception as e:
            logger.error(f"Failed to get sync status: {e}")
            return {'success': False, 'error': str(e)}


if __name__ == '__main__':
    sync_service = DataSyncService()
    
    import sys
    
    if len(sys.argv) > 1:
        command = sys.argv[1]
        
        if command == 'full':
            result = sync_service.full_sync()
            print(result)
        elif command == 'incremental':
            hours = int(sys.argv[2]) if len(sys.argv) > 2 else 1
            result = sync_service.incremental_sync(hours)
            print(result)
        elif command == 'status':
            result = sync_service.get_sync_status()
            print(result)
        elif command == 'single':
            if len(sys.argv) > 2:
                article_id = int(sys.argv[2])
                result = sync_service.sync_single_article(article_id)
                print(result)
            else:
                print("Usage: python sync_service.py single <article_id>")
        else:
            print("Usage: python sync_service.py [full|incremental|status|single]")
    else:
        print("Usage: python sync_service.py [full|incremental|status|single]")
