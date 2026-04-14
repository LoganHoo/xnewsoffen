import os
import logging
from typing import Dict, List, Optional
from datetime import datetime, timedelta
import redis
import json

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class RecommendationService:
    def __init__(self):
        self.redis_host = os.getenv('REDIS_HOST', 'localhost')
        self.redis_port = int(os.getenv('REDIS_PORT', 6379))
        self.redis_password = os.getenv('REDIS_PASSWORD')
        self.redis_db = int(os.getenv('REDIS_DB', 0))
        
        self.redis_client = None
        self._initialize_redis()
    
    def _initialize_redis(self):
        try:
            self.redis_client = redis.Redis(
                host=self.redis_host,
                port=self.redis_port,
                password=self.redis_password,
                db=self.redis_db,
                decode_responses=True
            )
            self.redis_client.ping()
            logger.info("Connected to Redis")
        except Exception as e:
            logger.error(f"Failed to connect to Redis: {e}")
    
    def get_user_recommendations(self, user_id: str, limit: int = 10) -> Dict:
        try:
            user_profile = self._get_user_profile(user_id)
            
            if not user_profile:
                return self._get_trending_articles(limit)
            
            recommendations = []
            
            if user_profile.get('favorite_categories'):
                category_articles = self._get_articles_by_categories(
                    user_profile['favorite_categories'],
                    limit // 2
                )
                recommendations.extend(category_articles)
            
            if user_profile.get('recently_viewed'):
                similar_articles = self._get_similar_articles(
                    user_profile['recently_viewed'],
                    limit // 2
                )
                recommendations.extend(similar_articles)
            
            recommendations = recommendations[:limit]
            
            return {
                'success': True,
                'user_id': user_id,
                'recommendations': recommendations,
                'count': len(recommendations)
            }
        except Exception as e:
            logger.error(f"Get user recommendations error: {e}")
            return {
                'success': False,
                'error': str(e),
                'recommendations': []
            }
    
    def get_trending_articles(self, limit: int = 10, category: Optional[str] = None) -> Dict:
        try:
            cache_key = f"trending:{category or 'all'}:{limit}"
            
            cached = self.redis_client.get(cache_key)
            if cached:
                return json.loads(cached)
            
            trending_articles = self._get_trending_from_db(limit, category)
            
            self.redis_client.setex(
                cache_key,
                3600,
                json.dumps(trending_articles)
            )
            
            return {
                'success': True,
                'category': category,
                'trending': trending_articles,
                'count': len(trending_articles)
            }
        except Exception as e:
            logger.error(f"Get trending articles error: {e}")
            return {
                'success': False,
                'error': str(e),
                'trending': []
            }
    
    def track_user_behavior(self, user_id: str, article_id: str, behavior: str) -> Dict:
        try:
            timestamp = int(datetime.utcnow().timestamp())
            
            if behavior == 'view':
                self._track_view(user_id, article_id, timestamp)
            elif behavior == 'like':
                self._track_like(user_id, article_id, timestamp)
            elif behavior == 'share':
                self._track_share(user_id, article_id, timestamp)
            
            return {
                'success': True,
                'message': 'Behavior tracked successfully'
            }
        except Exception as e:
            logger.error(f"Track user behavior error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def _get_user_profile(self, user_id: str) -> Optional[Dict]:
        try:
            profile_key = f"user_profile:{user_id}"
            profile_data = self.redis_client.get(profile_key)
            
            if profile_data:
                return json.loads(profile_data)
            
            return None
        except Exception as e:
            logger.error(f"Get user profile error: {e}")
            return None
    
    def _get_articles_by_categories(self, categories: List[str], limit: int) -> List[Dict]:
        try:
            from app import db, Article
            
            articles = Article.query.filter(
                Article.category.in_(categories)
            ).order_by(
                Article.view_count.desc()
            ).limit(limit).all()
            
            return [
                {
                    'id': article.id,
                    'title_zh': article.title_zh,
                    'title_en': article.title_en,
                    'summary_zh': article.summary_zh,
                    'summary_en': article.summary_en,
                    'category': article.category,
                    'view_count': article.view_count,
                    'publish_date': article.publish_date.isoformat()
                }
                for article in articles
            ]
        except Exception as e:
            logger.error(f"Get articles by categories error: {e}")
            return []
    
    def _get_similar_articles(self, article_ids: List[str], limit: int) -> List[Dict]:
        try:
            from app import db, Article
            
            articles = Article.query.filter(
                Article.id.in_(article_ids)
            ).order_by(
                Article.view_count.desc()
            ).limit(limit).all()
            
            return [
                {
                    'id': article.id,
                    'title_zh': article.title_zh,
                    'title_en': article.title_en,
                    'summary_zh': article.summary_zh,
                    'summary_en': article.summary_en,
                    'category': article.category,
                    'view_count': article.view_count,
                    'publish_date': article.publish_date.isoformat()
                }
                for article in articles
            ]
        except Exception as e:
            logger.error(f"Get similar articles error: {e}")
            return []
    
    def _get_trending_from_db(self, limit: int, category: Optional[str]) -> List[Dict]:
        try:
            from app import db, Article
            
            query = Article.query.filter(
                Article.publish_date >= datetime.utcnow() - timedelta(days=7)
            )
            
            if category:
                query = query.filter(Article.category == category)
            
            articles = query.order_by(
                Article.view_count.desc()
            ).limit(limit).all()
            
            return [
                {
                    'id': article.id,
                    'title_zh': article.title_zh,
                    'title_en': article.title_en,
                    'summary_zh': article.summary_zh,
                    'summary_en': article.summary_en,
                    'category': article.category,
                    'view_count': article.view_count,
                    'like_count': article.like_count,
                    'share_count': article.share_count,
                    'publish_date': article.publish_date.isoformat()
                }
                for article in articles
            ]
        except Exception as e:
            logger.error(f"Get trending from DB error: {e}")
            return []
    
    def _track_view(self, user_id: str, article_id: str, timestamp: int):
        view_key = f"user_views:{user_id}"
        self.redis_client.lpush(view_key, f"{article_id}:{timestamp}")
        self.redis_client.ltrim(view_key, 0, 49)
        
        profile_key = f"user_profile:{user_id}"
        self.redis_client.hincrby(profile_key, 'total_views', 1)
    
    def _track_like(self, user_id: str, article_id: str, timestamp: int):
        like_key = f"user_likes:{user_id}"
        self.redis_client.sadd(like_key, article_id)
        
        profile_key = f"user_profile:{user_id}"
        self.redis_client.hincrby(profile_key, 'total_likes', 1)
    
    def _track_share(self, user_id: str, article_id: str, timestamp: int):
        share_key = f"user_shares:{user_id}"
        self.redis_client.lpush(share_key, f"{article_id}:{timestamp}")
        self.redis_client.ltrim(share_key, 0, 19)
        
        profile_key = f"user_profile:{user_id}"
        self.redis_client.hincrby(profile_key, 'total_shares', 1)
