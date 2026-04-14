import os
import logging
from typing import List, Dict, Optional

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

try:
    from langchain_text_splitters import RecursiveCharacterTextSplitter
    from langchain_openai import OpenAIEmbeddings
    from langchain_pinecone import PineconeVectorStore
    import pinecone
    RAG_AVAILABLE = True
except ImportError as e:
    logger.warning(f"RAG dependencies not available: {e}")
    RAG_AVAILABLE = False


class RAGService:
    def __init__(self):
        self.api_key = os.getenv('PINECONE_API_KEY')
        self.environment = os.getenv('PINECONE_ENVIRONMENT', 'gcp-starter')
        self.index_name = os.getenv('PINECONE_INDEX', 'health-articles')
        self.openai_api_key = os.getenv('OPENAI_API_KEY')
        
        self.embeddings = None
        self.vectorstore = None
        self.text_splitter = None
        
        if RAG_AVAILABLE:
            self.text_splitter = RecursiveCharacterTextSplitter(
                chunk_size=1000,
                chunk_overlap=200,
                length_function=len
            )
        
        self._initialize()
    
    def _initialize(self):
        if not RAG_AVAILABLE:
            logger.warning("RAG dependencies not available, RAG service will not be initialized")
            return
        
        try:
            if self.api_key and self.openai_api_key:
                pinecone.init(
                    api_key=self.api_key,
                    environment=self.environment
                )
                
                self.embeddings = OpenAIEmbeddings(
                    openai_api_key=self.openai_api_key
                )
                
                if self.index_name in pinecone.list_indexes():
                    self.vectorstore = PineconeVectorStore.from_existing_index(
                        self.index_name,
                        self.embeddings
                    )
                    logger.info(f"Connected to Pinecone index: {self.index_name}")
                else:
                    logger.warning(f"Pinecone index '{self.index_name}' not found")
            else:
                logger.warning("Pinecone or OpenAI API key not configured")
        except Exception as e:
            logger.error(f"Failed to initialize RAG service: {e}")
    
    def search(
        self,
        query: str,
        limit: int = 10,
        filters: Optional[Dict] = None
    ) -> Dict:
        try:
            if not self.vectorstore:
                return {
                    'related_articles': [],
                    'background_info': {},
                    'fact_data': []
                }
            
            search_kwargs = {'k': limit}
            if filters:
                search_kwargs['filter'] = filters
            
            results = self.vectorstore.similarity_search_with_score(
                query,
                **search_kwargs
            )
            
            related_articles = []
            for doc, score in results:
                related_articles.append({
                    'content': doc.page_content,
                    'metadata': doc.metadata,
                    'score': float(score)
                })
            
            background_info = self._extract_background_info(related_articles)
            fact_data = self._extract_fact_data(related_articles)
            
            return {
                'related_articles': related_articles,
                'background_info': background_info,
                'fact_data': fact_data
            }
        except Exception as e:
            logger.error(f"RAG search error: {e}")
            return {
                'related_articles': [],
                'background_info': {},
                'fact_data': []
            }
    
    def _extract_background_info(self, articles: List[Dict]) -> Dict:
        background = {}
        
        for article in articles:
            metadata = article.get('metadata', {})
            category = metadata.get('category')
            date = metadata.get('publish_date')
            
            if category and category not in background:
                background[category] = {
                    'count': 0,
                    'latest_date': date,
                    'sample_titles': []
                }
            
            if category in background:
                background[category]['count'] += 1
                if date and date > background[category]['latest_date']:
                    background[category]['latest_date'] = date
                if len(background[category]['sample_titles']) < 3:
                    background[category]['sample_titles'].append(
                        metadata.get('title', '')
                    )
        
        return background
    
    def _extract_fact_data(self, articles: List[Dict]) -> List[Dict]:
        facts = []
        
        for article in articles:
            content = article.get('content', '')
            metadata = article.get('metadata', {})
            
            sentences = content.split('。')
            for sentence in sentences:
                if len(sentence) > 50 and any(
                    keyword in sentence
                    for keyword in ['研究表明', '数据显示', '统计', '调查']
                ):
                    facts.append({
                        'fact': sentence.strip(),
                        'source': metadata.get('title', ''),
                        'date': metadata.get('publish_date'),
                        'score': article.get('score', 0)
                    })
        
        return sorted(facts, key=lambda x: x['score'], reverse=True)[:10]
    
    def add_documents(self, documents: List[Dict]):
        try:
            if not self.vectorstore:
                logger.error("Vectorstore not initialized")
                return False
            
            texts = []
            metadatas = []
            
            for doc in documents:
                content = doc.get('content', '')
                metadata = {
                    'id': doc.get('id'),
                    'title': doc.get('title', ''),
                    'category': doc.get('category', ''),
                    'publish_date': doc.get('publish_date'),
                    'author': doc.get('author', ''),
                    'url': doc.get('url', '')
                }
                
                chunks = self.text_splitter.split_text(content)
                texts.extend(chunks)
                metadatas.extend([metadata] * len(chunks))
            
            if texts:
                self.vectorstore.add_texts(texts, metadatas)
                logger.info(f"Added {len(texts)} text chunks to vectorstore")
                return True
            
            return False
        except Exception as e:
            logger.error(f"Failed to add documents: {e}")
            return False
