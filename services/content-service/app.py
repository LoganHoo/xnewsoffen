from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_restx import Api, Resource, fields
from config import Config
from models import db, Article, Category, ArticleSource, CollectionTask, AdPosition, Advertisement
from datetime import datetime
import requests
import feedparser
from bs4 import BeautifulSoup
import json
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
app.config.from_object(Config)
CORS(app)

db.init_app(app)

api = Api(
    app,
    version='1.0',
    title='Content Service API',
    description='健康资讯内容服务 API',
    doc='/api/docs'
)

ns = api.namespace('api/v1', description='内容操作')
admin_ns = api.namespace('api/v1/admin', description='管理操作')

article_model = api.model('Article', {
    'title_en': fields.String(required=True, description='英文标题'),
    'title_zh': fields.String(required=True, description='中文标题'),
    'content_en': fields.String(required=True, description='英文内容'),
    'content_zh': fields.String(required=True, description='中文内容'),
    'summary_en': fields.String(description='英文摘要'),
    'summary_zh': fields.String(description='中文摘要'),
    'category_id': fields.Integer(description='分类ID'),
    'cover_image': fields.String(description='封面图片'),
    'author': fields.String(description='作者'),
    'publish_date': fields.DateTime(description='发布日期'),
})

category_model = api.model('Category', {
    'name_en': fields.String(required=True, description='英文名称'),
    'name_zh': fields.String(required=True, description='中文名称'),
    'slug': fields.String(required=True, description='URL别名'),
})

@ns.route('/health')
class HealthCheck(Resource):
    def get(self):
        return {'success': True, 'message': 'Content Service is healthy'}

@ns.route('/articles')
class ArticleList(Resource):
    def get(self):
        articles = Article.query.order_by(Article.publish_date.desc()).limit(20).all()
        return {
            'success': True,
            'data': {
                'articles': [
                    {
                        'id': a.id,
                        'title': a.title_zh,
                        'title_en': a.title_en,
                        'title_zh': a.title_zh,
                        'summary': a.summary_zh,
                        'summary_en': a.summary_en,
                        'summary_zh': a.summary_zh,
                        'coverImage': a.cover_image,
                        'author': a.author,
                        'category_id': a.category_id,
                        'publishDate': a.publish_date.isoformat() if a.publish_date else None,
                        'viewCount': a.view_count,
                        'likeCount': a.like_count,
                        'shareCount': a.share_count,
                    } for a in articles
                ]
            }
        }

@ns.route('/articles/<int:id>')
class ArticleDetail(Resource):
    def get(self, id):
        article = Article.query.get_or_404(id)
        return {
            'success': True,
            'data': {
                'id': article.id,
                'title': article.title_zh,
                'title_en': article.title_en,
                'title_zh': article.title_zh,
                'summary': article.summary_zh,
                'summary_en': article.summary_en,
                'summary_zh': article.summary_zh,
                'content': article.content_zh,
                'content_en': article.content_en,
                'content_zh': article.content_zh,
                'coverImage': article.cover_image,
                'author': article.author,
                'category_id': article.category_id,
                'publishDate': article.publish_date.isoformat() if article.publish_date else None,
                'viewCount': article.view_count,
                'likeCount': article.like_count,
                'shareCount': article.share_count,
            }
        }

@ns.route('/categories')
class CategoryList(Resource):
    def get(self):
        categories = Category.query.all()
        return {
            'success': True,
            'data': {
                'categories': [
                    {
                        'id': c.id,
                        'name_en': c.name_en,
                        'name_zh': c.name_zh,
                        'name': c.name_zh,
                        'slug': c.slug
                    } for c in categories
                ]
            }
        }

@ns.route('/categories/<int:category_id>/articles')
class CategoryArticles(Resource):
    def get(self, category_id):
        limit = min(int(request.args.get('limit', 20)), 50)
        articles = Article.query.filter_by(category_id=category_id).order_by(
            Article.publish_date.desc()
        ).limit(limit).all()
        
        return {
            'success': True,
            'data': {
                'categoryId': category_id,
                'articles': [
                    {
                        'id': a.id,
                        'title': a.title_zh,
                        'summary': a.summary_zh,
                        'coverImage': a.cover_image,
                        'author': a.author,
                        'publishDate': a.publish_date.isoformat() if a.publish_date else None,
                        'viewCount': a.view_count
                    } for a in articles
                ]
            }
        }

@admin_ns.route('/articles')
class AdminArticleList(Resource):
    @admin_ns.expect(article_model)
    def post(self):
        data = request.json
        article = Article(
            title_en=data.get('title_en'),
            title_zh=data.get('title_zh'),
            content_en=data.get('content_en'),
            content_zh=data.get('content_zh'),
            summary_en=data.get('summary_en'),
            summary_zh=data.get('summary_zh'),
            category_id=data.get('category_id'),
            cover_image=data.get('cover_image'),
            author=data.get('author'),
            publish_date=datetime.fromisoformat(data.get('publish_date')) if data.get('publish_date') else datetime.utcnow(),
            view_count=0,
            like_count=0,
            share_count=0,
            source_url=data.get('source_url'),
            is_collected=data.get('is_collected', False),
            collection_status=data.get('collection_status', 'pending')
        )
        db.session.add(article)
        db.session.commit()
        return {'success': True, 'data': {'id': article.id}}, 201

@admin_ns.route('/articles/<int:id>')
class AdminArticleDetail(Resource):
    def get(self, id):
        article = Article.query.get_or_404(id)
        return {
            'success': True,
            'data': {
                'id': article.id,
                'title_en': article.title_en,
                'title_zh': article.title_zh,
                'content_en': article.content_en,
                'content_zh': article.content_zh,
                'summary_en': article.summary_en,
                'summary_zh': article.summary_zh,
                'category_id': article.category_id,
                'cover_image': article.cover_image,
                'author': article.author,
                'publish_date': article.publish_date.isoformat() if article.publish_date else None,
                'view_count': article.view_count,
                'like_count': article.like_count,
                'share_count': article.share_count,
                'source_url': article.source_url,
                'is_collected': article.is_collected,
                'collection_status': article.collection_status,
            }
        }

    @admin_ns.expect(article_model)
    def put(self, id):
        article = Article.query.get_or_404(id)
        data = request.json
        article.title_en = data.get('title_en', article.title_en)
        article.title_zh = data.get('title_zh', article.title_zh)
        article.content_en = data.get('content_en', article.content_en)
        article.content_zh = data.get('content_zh', article.content_zh)
        article.summary_en = data.get('summary_en', article.summary_en)
        article.summary_zh = data.get('summary_zh', article.summary_zh)
        article.category_id = data.get('category_id', article.category_id)
        article.cover_image = data.get('cover_image', article.cover_image)
        article.author = data.get('author', article.author)
        if data.get('publish_date'):
            article.publish_date = datetime.fromisoformat(data.get('publish_date'))
        article.source_url = data.get('source_url', article.source_url)
        article.is_collected = data.get('is_collected', article.is_collected)
        article.collection_status = data.get('collection_status', article.collection_status)
        db.session.commit()
        return {'success': True}

    def delete(self, id):
        article = Article.query.get_or_404(id)
        db.session.delete(article)
        db.session.commit()
        return {'success': True}

@admin_ns.route('/categories')
class AdminCategoryList(Resource):
    @admin_ns.expect(category_model)
    def post(self):
        data = request.json
        category = Category(
            name_en=data.get('name_en'),
            name_zh=data.get('name_zh'),
            slug=data.get('slug')
        )
        db.session.add(category)
        db.session.commit()
        return {'success': True, 'data': {'id': category.id}}, 201

@admin_ns.route('/categories/<int:id>')
class AdminCategoryDetail(Resource):
    def get(self, id):
        category = Category.query.get_or_404(id)
        return {
            'success': True,
            'data': {
                'id': category.id,
                'name_en': category.name_en,
                'name_zh': category.name_zh,
                'slug': category.slug
            }
        }

    @admin_ns.expect(category_model)
    def put(self, id):
        category = Category.query.get_or_404(id)
        data = request.json
        category.name_en = data.get('name_en', category.name_en)
        category.name_zh = data.get('name_zh', category.name_zh)
        category.slug = data.get('slug', category.slug)
        db.session.commit()
        return {'success': True}

    def delete(self, id):
        category = Category.query.get_or_404(id)
        db.session.delete(category)
        db.session.commit()
        return {'success': True}

article_source_model = api.model('ArticleSource', {
    'name': fields.String(required=True, description='来源名称'),
    'url': fields.String(required=True, description='来源URL'),
    'source_type': fields.String(required=True, description='来源类型'),
    'config': fields.String(description='配置JSON'),
    'is_active': fields.Boolean(description='是否激活'),
    'collection_interval': fields.Integer(description='采集间隔(秒)'),
})

ad_position_model = api.model('AdPosition', {
    'name': fields.String(required=True, description='位置名称'),
    'slug': fields.String(required=True, description='URL别名'),
    'description': fields.String(description='描述'),
    'position_type': fields.String(required=True, description='位置类型'),
    'width': fields.Integer(description='宽度'),
    'height': fields.Integer(description='高度'),
    'is_active': fields.Boolean(description='是否激活'),
})

advertisement_model = api.model('Advertisement', {
    'position_id': fields.Integer(required=True, description='广告位ID'),
    'title': fields.String(description='广告标题'),
    'ad_code': fields.String(required=True, description='广告代码'),
    'image_url': fields.String(description='图片URL'),
    'link_url': fields.String(description='链接URL'),
    'start_date': fields.DateTime(description='开始日期'),
    'end_date': fields.DateTime(description='结束日期'),
    'priority': fields.Integer(description='优先级'),
    'is_active': fields.Boolean(description='是否激活'),
})

@admin_ns.route('/article-sources')
class AdminArticleSourceList(Resource):
    def get(self):
        sources = ArticleSource.query.all()
        return {
            'success': True,
            'data': {
                'sources': [
                    {
                        'id': s.id,
                        'name': s.name,
                        'url': s.url,
                        'source_type': s.source_type,
                        'config': json.loads(s.config) if s.config else None,
                        'is_active': s.is_active,
                        'last_collection': s.last_collection.isoformat() if s.last_collection else None,
                        'collection_interval': s.collection_interval,
                        'created_at': s.created_at.isoformat() if s.created_at else None,
                    } for s in sources
                ]
            }
        }

    @admin_ns.expect(article_source_model)
    def post(self):
        data = request.json
        source = ArticleSource(
            name=data.get('name'),
            url=data.get('url'),
            source_type=data.get('source_type'),
            config=json.dumps(data.get('config')) if data.get('config') else None,
            is_active=data.get('is_active', True),
            collection_interval=data.get('collection_interval', 3600)
        )
        db.session.add(source)
        db.session.commit()
        return {'success': True, 'data': {'id': source.id}}, 201

@admin_ns.route('/article-sources/<int:id>')
class AdminArticleSourceDetail(Resource):
    def get(self, id):
        source = ArticleSource.query.get_or_404(id)
        return {
            'success': True,
            'data': {
                'id': source.id,
                'name': source.name,
                'url': source.url,
                'source_type': source.source_type,
                'config': json.loads(source.config) if source.config else None,
                'is_active': source.is_active,
                'last_collection': source.last_collection.isoformat() if source.last_collection else None,
                'collection_interval': source.collection_interval,
                'created_at': source.created_at.isoformat() if source.created_at else None,
            }
        }

    @admin_ns.expect(article_source_model)
    def put(self, id):
        source = ArticleSource.query.get_or_404(id)
        data = request.json
        source.name = data.get('name', source.name)
        source.url = data.get('url', source.url)
        source.source_type = data.get('source_type', source.source_type)
        source.config = json.dumps(data.get('config')) if data.get('config') else source.config
        source.is_active = data.get('is_active', source.is_active)
        source.collection_interval = data.get('collection_interval', source.collection_interval)
        db.session.commit()
        return {'success': True}

    def delete(self, id):
        source = ArticleSource.query.get_or_404(id)
        db.session.delete(source)
        db.session.commit()
        return {'success': True}

@admin_ns.route('/article-sources/<int:id>/collect')
class AdminArticleSourceCollect(Resource):
    def post(self, id):
        source = ArticleSource.query.get_or_404(id)
        
        if not source.is_active:
            return {'success': False, 'message': 'Source is not active'}, 400
        
        task = CollectionTask(
            source_id=id,
            status='running',
            started_at=datetime.utcnow()
        )
        db.session.add(task)
        db.session.commit()
        
        try:
            articles_collected = 0
            
            if source.source_type == 'rss':
                articles_collected = self._collect_from_rss(source)
            elif source.source_type == 'api':
                articles_collected = self._collect_from_api(source)
            elif source.source_type == 'web':
                articles_collected = self._collect_from_web(source)
            
            task.status = 'completed'
            task.articles_collected = articles_collected
            task.completed_at = datetime.utcnow()
            source.last_collection = datetime.utcnow()
            db.session.commit()
            
            return {
                'success': True,
                'message': f'Successfully collected {articles_collected} articles',
                'data': {
                    'articles_collected': articles_collected,
                    'task_id': task.id
                }
            }
        except Exception as e:
            task.status = 'failed'
            task.error_message = str(e)
            task.completed_at = datetime.utcnow()
            db.session.commit()
            logger.error(f'Collection failed for source {id}: {str(e)}')
            return {'success': False, 'message': str(e)}, 500
    
    def _collect_from_rss(self, source):
        feed = feedparser.parse(source.url)
        articles_collected = 0
        
        for entry in feed.entries[:20]:
            existing_article = Article.query.filter_by(source_url=entry.link).first()
            if existing_article:
                continue
            
            try:
                content = entry.get('content', [{}])[0].get('value') if entry.get('content') else entry.get('description', '')
                
                article = Article(
                    title_en=entry.get('title', ''),
                    title_zh=entry.get('title', ''),
                    content_en=content,
                    content_zh=content,
                    summary_en=entry.get('summary', '')[:500],
                    summary_zh=entry.get('summary', '')[:500],
                    source_url=entry.link,
                    is_collected=True,
                    collection_status='completed',
                    publish_date=datetime(*entry.published_parsed[:6]) if hasattr(entry, 'published_parsed') and entry.published_parsed else datetime.utcnow(),
                    author=entry.get('author', 'Unknown')
                )
                db.session.add(article)
                articles_collected += 1
            except Exception as e:
                logger.error(f'Error processing RSS entry: {str(e)}')
                continue
        
        db.session.commit()
        return articles_collected
    
    def _collect_from_api(self, source):
        config = json.loads(source.config) if source.config else {}
        response = requests.get(source.url, headers=config.get('headers', {}))
        response.raise_for_status()
        
        data = response.json()
        articles_data = data if isinstance(data, list) else data.get('articles', [])
        articles_collected = 0
        
        for item in articles_data[:20]:
            existing_article = Article.query.filter_by(source_url=item.get('url')).first()
            if existing_article:
                continue
            
            try:
                article = Article(
                    title_en=item.get('title', ''),
                    title_zh=item.get('title', ''),
                    content_en=item.get('content', ''),
                    content_zh=item.get('content', ''),
                    summary_en=item.get('summary', '')[:500],
                    summary_zh=item.get('summary', '')[:500],
                    source_url=item.get('url'),
                    is_collected=True,
                    collection_status='completed',
                    publish_date=datetime.fromisoformat(item.get('publish_date')) if item.get('publish_date') else datetime.utcnow(),
                    author=item.get('author', 'Unknown')
                )
                db.session.add(article)
                articles_collected += 1
            except Exception as e:
                logger.error(f'Error processing API item: {str(e)}')
                continue
        
        db.session.commit()
        return articles_collected
    
    def _collect_from_web(self, source):
        config = json.loads(source.config) if source.config else {}
        response = requests.get(source.url)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.text, 'html.parser')
        articles_collected = 0
        
        article_links = soup.select(config.get('article_selector', 'a'))
        
        for link in article_links[:20]:
            url = link.get('href')
            if not url:
                continue
            
            if not url.startswith('http'):
                url = source.url.rsplit('/', 1)[0] + '/' + url.lstrip('/')
            
            existing_article = Article.query.filter_by(source_url=url).first()
            if existing_article:
                continue
            
            try:
                article_response = requests.get(url)
                article_soup = BeautifulSoup(article_response.text, 'html.parser')
                
                title = article_soup.select_one(config.get('title_selector', 'h1'))
                content = article_soup.select_one(config.get('content_selector', 'article'))
                
                if title and content:
                    article = Article(
                        title_en=title.get_text(strip=True),
                        title_zh=title.get_text(strip=True),
                        content_en=str(content),
                        content_zh=str(content),
                        summary_en=content.get_text(strip=True)[:500],
                        summary_zh=content.get_text(strip=True)[:500],
                        source_url=url,
                        is_collected=True,
                        collection_status='completed',
                        publish_date=datetime.utcnow(),
                        author='Unknown'
                    )
                    db.session.add(article)
                    articles_collected += 1
            except Exception as e:
                logger.error(f'Error processing web article: {str(e)}')
                continue
        
        db.session.commit()
        return articles_collected

@admin_ns.route('/collection-tasks')
class AdminCollectionTaskList(Resource):
    def get(self):
        tasks = CollectionTask.query.order_by(CollectionTask.created_at.desc()).limit(50).all()
        return {
            'success': True,
            'data': {
                'tasks': [
                    {
                        'id': t.id,
                        'source_id': t.source_id,
                        'status': t.status,
                        'articles_collected': t.articles_collected,
                        'error_message': t.error_message,
                        'started_at': t.started_at.isoformat() if t.started_at else None,
                        'completed_at': t.completed_at.isoformat() if t.completed_at else None,
                        'created_at': t.created_at.isoformat() if t.created_at else None,
                    } for t in tasks
                ]
            }
        }

@admin_ns.route('/ad-positions')
class AdminAdPositionList(Resource):
    def get(self):
        positions = AdPosition.query.all()
        return {
            'success': True,
            'data': {
                'positions': [
                    {
                        'id': p.id,
                        'name': p.name,
                        'slug': p.slug,
                        'description': p.description,
                        'position_type': p.position_type,
                        'width': p.width,
                        'height': p.height,
                        'is_active': p.is_active,
                        'created_at': p.created_at.isoformat() if p.created_at else None,
                    } for p in positions
                ]
            }
        }

    @admin_ns.expect(ad_position_model)
    def post(self):
        data = request.json
        position = AdPosition(
            name=data.get('name'),
            slug=data.get('slug'),
            description=data.get('description'),
            position_type=data.get('position_type'),
            width=data.get('width'),
            height=data.get('height'),
            is_active=data.get('is_active', True)
        )
        db.session.add(position)
        db.session.commit()
        return {'success': True, 'data': {'id': position.id}}, 201

@admin_ns.route('/ad-positions/<int:id>')
class AdminAdPositionDetail(Resource):
    def get(self, id):
        position = AdPosition.query.get_or_404(id)
        return {
            'success': True,
            'data': {
                'id': position.id,
                'name': position.name,
                'slug': position.slug,
                'description': position.description,
                'position_type': position.position_type,
                'width': position.width,
                'height': position.height,
                'is_active': position.is_active,
                'created_at': position.created_at.isoformat() if position.created_at else None,
            }
        }

    @admin_ns.expect(ad_position_model)
    def put(self, id):
        position = AdPosition.query.get_or_404(id)
        data = request.json
        position.name = data.get('name', position.name)
        position.slug = data.get('slug', position.slug)
        position.description = data.get('description', position.description)
        position.position_type = data.get('position_type', position.position_type)
        position.width = data.get('width', position.width)
        position.height = data.get('height', position.height)
        position.is_active = data.get('is_active', position.is_active)
        db.session.commit()
        return {'success': True}

    def delete(self, id):
        position = AdPosition.query.get_or_404(id)
        db.session.delete(position)
        db.session.commit()
        return {'success': True}

@admin_ns.route('/advertisements')
class AdminAdvertisementList(Resource):
    def get(self):
        ads = Advertisement.query.order_by(Advertisement.priority.desc()).all()
        return {
            'success': True,
            'data': {
                'advertisements': [
                    {
                        'id': a.id,
                        'position_id': a.position_id,
                        'title': a.title,
                        'ad_code': a.ad_code,
                        'image_url': a.image_url,
                        'link_url': a.link_url,
                        'start_date': a.start_date.isoformat() if a.start_date else None,
                        'end_date': a.end_date.isoformat() if a.end_date else None,
                        'priority': a.priority,
                        'is_active': a.is_active,
                        'click_count': a.click_count,
                        'impression_count': a.impression_count,
                        'created_at': a.created_at.isoformat() if a.created_at else None,
                        'updated_at': a.updated_at.isoformat() if a.updated_at else None,
                    } for a in ads
                ]
            }
        }

    @admin_ns.expect(advertisement_model)
    def post(self):
        data = request.json
        advertisement = Advertisement(
            position_id=data.get('position_id'),
            title=data.get('title'),
            ad_code=data.get('ad_code'),
            image_url=data.get('image_url'),
            link_url=data.get('link_url'),
            start_date=datetime.fromisoformat(data.get('start_date')) if data.get('start_date') else None,
            end_date=datetime.fromisoformat(data.get('end_date')) if data.get('end_date') else None,
            priority=data.get('priority', 0),
            is_active=data.get('is_active', True)
        )
        db.session.add(advertisement)
        db.session.commit()
        return {'success': True, 'data': {'id': advertisement.id}}, 201

@admin_ns.route('/advertisements/<int:id>')
class AdminAdvertisementDetail(Resource):
    def get(self, id):
        advertisement = Advertisement.query.get_or_404(id)
        return {
            'success': True,
            'data': {
                'id': advertisement.id,
                'position_id': advertisement.position_id,
                'title': advertisement.title,
                'ad_code': advertisement.ad_code,
                'image_url': advertisement.image_url,
                'link_url': advertisement.link_url,
                'start_date': advertisement.start_date.isoformat() if advertisement.start_date else None,
                'end_date': advertisement.end_date.isoformat() if advertisement.end_date else None,
                'priority': advertisement.priority,
                'is_active': advertisement.is_active,
                'click_count': advertisement.click_count,
                'impression_count': advertisement.impression_count,
                'created_at': advertisement.created_at.isoformat() if advertisement.created_at else None,
                'updated_at': advertisement.updated_at.isoformat() if advertisement.updated_at else None,
            }
        }

    @admin_ns.expect(advertisement_model)
    def put(self, id):
        advertisement = Advertisement.query.get_or_404(id)
        data = request.json
        advertisement.position_id = data.get('position_id', advertisement.position_id)
        advertisement.title = data.get('title', advertisement.title)
        advertisement.ad_code = data.get('ad_code', advertisement.ad_code)
        advertisement.image_url = data.get('image_url', advertisement.image_url)
        advertisement.link_url = data.get('link_url', advertisement.link_url)
        if data.get('start_date'):
            advertisement.start_date = datetime.fromisoformat(data.get('start_date'))
        if data.get('end_date'):
            advertisement.end_date = datetime.fromisoformat(data.get('end_date'))
        advertisement.priority = data.get('priority', advertisement.priority)
        advertisement.is_active = data.get('is_active', advertisement.is_active)
        db.session.commit()
        return {'success': True}

    def delete(self, id):
        advertisement = Advertisement.query.get_or_404(id)
        db.session.delete(advertisement)
        db.session.commit()
        return {'success': True}

@ns.route('/advertisements/position/<string:slug>')
class PublicAdvertisementsByPosition(Resource):
    def get(self, slug):
        position = AdPosition.query.filter_by(slug=slug, is_active=True).first()
        if not position:
            return {'success': False, 'message': 'Position not found'}, 404
        
        now = datetime.utcnow()
        ads = Advertisement.query.filter_by(
            position_id=position.id,
            is_active=True
        ).filter(
            (Advertisement.start_date == None) | (Advertisement.start_date <= now),
            (Advertisement.end_date == None) | (Advertisement.end_date >= now)
        ).order_by(Advertisement.priority.desc()).all()
        
        for ad in ads:
            ad.impression_count += 1
        
        db.session.commit()
        
        return {
            'success': True,
            'data': {
                'position': {
                    'id': position.id,
                    'name': position.name,
                    'slug': position.slug,
                    'width': position.width,
                    'height': position.height,
                },
                'advertisements': [
                    {
                        'id': a.id,
                        'title': a.title,
                        'ad_code': a.ad_code,
                        'image_url': a.image_url,
                        'link_url': a.link_url,
                    } for a in ads
                ]
            }
        }

@ns.route('/advertisements/<int:id>/click')
class PublicAdvertisementClick(Resource):
    def post(self, id):
        advertisement = Advertisement.query.get_or_404(id)
        advertisement.click_count += 1
        db.session.commit()
        return {'success': True}

if __name__ == '__main__':
    with app.app_context():
        # 先删除所有表，然后重新创建，确保表结构与模型定义一致
        db.drop_all()
        db.create_all()
    app.run(host='0.0.0.0', port=Config.PORT, debug=True)
