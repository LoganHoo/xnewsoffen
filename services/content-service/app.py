from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_restx import Api, Resource, fields
from config import Config
from models import db, Article, Category, ArticleSource, CollectionTask, AdPosition, Advertisement
from datetime import datetime, timedelta
import requests
import feedparser
from bs4 import BeautifulSoup
import json
import logging
from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.cron import CronTrigger
from scheduler import daily_rewrite_task, update_trending_keywords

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
    'name': fields.String(required=True, description='名称'),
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
                        'title': a.title_zh or a.title_en or a.title,
                        'title_en': a.title_en,
                        'title_zh': a.title_zh,
                        'summary': a.summary_zh or a.summary_en or a.summary,
                        'summary_en': a.summary_en,
                        'summary_zh': a.summary_zh,
                        'coverImage': a.cover_image,
                        'author': a.author,
                        'category_id': a.category_id,
                        'categoryName': a.category.name_zh if a.category and a.category.name_zh else (a.category.name if a.category else None),
                        'publishDate': a.publish_date.isoformat() if a.publish_date else None,
                        'viewCount': a.view_count,
                        'likeCount': a.like_count,
                        'shareCount': a.share_count,
                    } for a in articles
                ]
            }
        }

@ns.route('/articles/<string:id>')
class ArticleDetail(Resource):
    def get(self, id):
        article = Article.query.get_or_404(id)
        # 获取分类信息
        category_name = None
        if article.category_id:
            category = Category.query.get(article.category_id)
            if category:
                category_name = category.name
        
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
                'categoryName': category_name,
                'publishDate': article.publish_date.isoformat() if article.publish_date else None,
                'viewCount': article.view_count,
                'likeCount': article.like_count,
                'shareCount': article.share_count,
                'keywords': article.keywords,
                'description': article.description,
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
                        'name': c.name,
                        'slug': c.slug
                    } for c in categories
                ]
            }
        }

@ns.route('/categories/<int:category_id>/articles')
class CategoryArticles(Resource):
    def get(self, category_id):
        limit = min(int(request.args.get('limit', 20)), 50)
        page = int(request.args.get('page', 1))
        offset = (page - 1) * limit
        
        total = Article.query.filter_by(category_id=category_id).count()
        articles = Article.query.filter_by(category_id=category_id).order_by(
            Article.publish_date.desc()
        ).offset(offset).limit(limit).all()
        
        return {
            'success': True,
            'data': {
                'categoryId': category_id,
                'total': total,
                'page': page,
                'limit': limit,
                'hasMore': offset + limit < total,
                'articles': [
                    {
                        'id': a.id,
                        'title': a.title_zh,
                        'summary': a.summary_zh,
                        'coverImage': a.cover_image,
                        'author': a.author,
                        'category_id': a.category_id,
                        'categoryName': a.category.name if a.category else None,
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
            name=data.get('name'),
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
                'name': category.name,
                'slug': category.slug
            }
        }

    @admin_ns.expect(category_model)
    def put(self, id):
        category = Category.query.get_or_404(id)
        data = request.json
        category.name = data.get('name', category.name)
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

def collect_from_source(source):
    if not source.is_active:
        logger.info(f'Source {source.id} is not active, skipping collection')
        return 0
    
    task = CollectionTask(
        source_id=source.id,
        status='running',
        started_at=datetime.utcnow()
    )
    db.session.add(task)
    db.session.commit()
    
    try:
        articles_collected = 0
        
        if source.source_type == 'rss':
            articles_collected = _collect_from_rss(source)
        elif source.source_type == 'api':
            articles_collected = _collect_from_api(source)
        elif source.source_type == 'web':
            articles_collected = _collect_from_web(source)
        
        task.status = 'completed'
        task.articles_collected = articles_collected
        task.completed_at = datetime.utcnow()
        source.last_collection = datetime.utcnow()
        db.session.commit()
        
        logger.info(f'Successfully collected {articles_collected} articles from source {source.id}')
        return articles_collected
    except Exception as e:
        task.status = 'failed'
        task.error_message = str(e)
        task.completed_at = datetime.utcnow()
        db.session.commit()
        logger.error(f'Collection failed for source {source.id}: {str(e)}')
        return 0

def collect_all_sources():
    with app.app_context():
        logger.info('Starting scheduled collection of all active sources')
        sources = ArticleSource.query.filter_by(is_active=True).all()
        total_collected = 0
        
        for source in sources:
            total_collected += collect_from_source(source)
        
        logger.info(f'Scheduled collection completed. Total articles collected: {total_collected}')
        return total_collected

@admin_ns.route('/article-sources/<int:id>/collect')
class AdminArticleSourceCollect(Resource):
    def post(self, id):
        source = ArticleSource.query.get_or_404(id)
        
        if not source.is_active:
            return {'success': False, 'message': 'Source is not active'}, 400
        
        articles_collected = collect_from_source(source)
        
        if articles_collected >= 0:
            return {
                'success': True,
                'message': f'Successfully collected {articles_collected} articles',
                'data': {
                    'articles_collected': articles_collected
                }
            }
        else:
            return {'success': False, 'message': 'Collection failed'}, 500
    
def _collect_from_rss(source):
    from translation_service import translate_article

    feed = feedparser.parse(source.url)
    articles_collected = 0

    for entry in feed.entries[:20]:
        existing_article = Article.query.filter_by(source_url=entry.link).first()
        if existing_article:
            continue

        title = entry.get('title', '')
        existing_by_title = Article.query.filter(
            (Article.title_en == title) | (Article.title_zh == title)
        ).first()
        if existing_by_title:
            logger.info(f'Article with title already exists, skipping: {title[:30]}...')
            continue

        try:
            content = entry.get('content', [{}])[0].get('value') if entry.get('content') else entry.get('description', '')
            summary = entry.get('summary', '')[:500]

            article = Article(
                title_en=title,
                title_zh=title,
                content_en=content,
                content_zh=content,
                summary_en=summary,
                summary_zh=summary,
                source_url=entry.link,
                is_collected=True,
                collection_status='pending_translation',
                publish_date=datetime(*entry.published_parsed[:6]) if hasattr(entry, 'published_parsed') and entry.published_parsed else datetime.utcnow(),
                author=entry.get('author', 'Unknown')
            )
            db.session.add(article)
            db.session.flush()

            translate_article(article, 'both')
            
            existing_after_translation = Article.query.filter(
                Article.id != article.id,
                ((Article.title_en == article.title_en) | (Article.title_zh == article.title_zh))
            ).first()
            
            if existing_after_translation:
                logger.info(f'Article title after translation already exists, deleting: {article.title_zh[:30] if article.title_zh else article.title_en[:30]}...')
                db.session.delete(article)
                db.session.commit()
                continue
            
            article.collection_status = 'completed'

            articles_collected += 1
            logger.info(f'采集并翻译文章: {title[:30]}...')
        except Exception as e:
            logger.error(f'Error processing RSS entry: {str(e)}')
            continue

    db.session.commit()
    return articles_collected

def _collect_from_api(source):
    from translation_service import translate_article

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

        title = item.get('title', '')
        existing_by_title = Article.query.filter(
            (Article.title_en == title) | (Article.title_zh == title)
        ).first()
        if existing_by_title:
            logger.info(f'Article with title already exists, skipping: {title[:30]}...')
            continue

        try:
            content = item.get('content', '')
            summary = item.get('summary', '')[:500]

            article = Article(
                title_en=title,
                title_zh=title,
                content_en=content,
                content_zh=content,
                summary_en=summary,
                summary_zh=summary,
                source_url=item.get('url'),
                is_collected=True,
                collection_status='pending_translation',
                publish_date=datetime.fromisoformat(item.get('publish_date')) if item.get('publish_date') else datetime.utcnow(),
                author=item.get('author', 'Unknown')
            )
            db.session.add(article)
            db.session.flush()

            translate_article(article, 'both')
            
            existing_after_translation = Article.query.filter(
                Article.id != article.id,
                ((Article.title_en == article.title_en) | (Article.title_zh == article.title_zh))
            ).first()
            
            if existing_after_translation:
                logger.info(f'Article title after translation already exists, deleting: {article.title_zh[:30] if article.title_zh else article.title_en[:30]}...')
                db.session.delete(article)
                db.session.commit()
                continue
            
            article.collection_status = 'completed'

            articles_collected += 1
            logger.info(f'采集并翻译API文章: {title[:30]}...')
        except Exception as e:
            logger.error(f'Error processing API item: {str(e)}')
            continue

    db.session.commit()
    return articles_collected

def _collect_from_web(source):
    from translation_service import translate_article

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

            title_elem = article_soup.select_one(config.get('title_selector', 'h1'))
            content_elem = article_soup.select_one(config.get('content_selector', 'article'))

            if title_elem and content_elem:
                title = title_elem.get_text(strip=True)
                
                existing_by_title = Article.query.filter(
                    (Article.title_en == title) | (Article.title_zh == title)
                ).first()
                if existing_by_title:
                    logger.info(f'Article with title already exists, skipping: {title[:30]}...')
                    continue
                
                content = str(content_elem)
                summary = content_elem.get_text(strip=True)[:500]

                article = Article(
                    title_en=title,
                    title_zh=title,
                    content_en=content,
                    content_zh=content,
                    summary_en=summary,
                    summary_zh=summary,
                    source_url=url,
                    is_collected=True,
                    collection_status='pending_translation',
                    publish_date=datetime.utcnow(),
                    author='Unknown'
                )
                db.session.add(article)
                db.session.flush()

                translate_article(article, 'both')
                
                existing_after_translation = Article.query.filter(
                    Article.id != article.id,
                    ((Article.title_en == article.title_en) | (Article.title_zh == article.title_zh))
                ).first()
                
                if existing_after_translation:
                    logger.info(f'Article title after translation already exists, deleting: {article.title_zh[:30] if article.title_zh else article.title_en[:30]}...')
                    db.session.delete(article)
                    db.session.commit()
                    continue
                
                article.collection_status = 'completed'

                articles_collected += 1
                logger.info(f'采集并翻译Web文章: {title[:30]}...')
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

# 创建后台调度器
scheduler = BackgroundScheduler()

# 配置每天凌晨1点执行采集任务
scheduler.add_job(
    func=collect_all_sources,
    trigger=CronTrigger(hour=1, minute=0),  # 每天凌晨1点执行
    id='collect_all_sources',
    name='Collect articles from all active sources',
    replace_existing=True,
    misfire_grace_time=3600  # 允许1小时的延迟
)

# 配置每天晚上10点执行AI重写任务
scheduler.add_job(
    func=daily_rewrite_task,
    trigger=CronTrigger(hour=22, minute=0),  # 每天晚上10点执行
    id='daily_ai_rewrite',
    name='Daily AI article rewrite',
    replace_existing=True,
    misfire_grace_time=3600  # 允许1小时的延迟
)

# 配置每天晚上9点更新热点关键词
scheduler.add_job(
    func=update_trending_keywords,
    trigger=CronTrigger(hour=21, minute=0),  # 每天晚上9点执行
    id='update_trending_keywords',
    name='Update trending keywords',
    replace_existing=True,
    misfire_grace_time=3600  # 允许1小时的延迟
)

# 配置每天凌晨2点执行批量翻译任务
from translation_service import batch_translate_pending_articles
scheduler.add_job(
    func=batch_translate_pending_articles,
    trigger=CronTrigger(hour=2, minute=0),  # 每天凌晨2点执行
    id='batch_translate_articles',
    name='Batch translate pending articles',
    replace_existing=True,
    misfire_grace_time=3600  # 允许1小时的延迟
)

# 翻译API端点
translation_model = api.model('Translation', {
    'text': fields.String(required=True, description='要翻译的文本'),
    'source_lang': fields.String(required=True, description='源语言 (zh/en)'),
    'target_lang': fields.String(required=True, description='目标语言 (zh/en)'),
})

@admin_ns.route('/translate')
class AdminTranslate(Resource):
    @admin_ns.expect(translation_model)
    def post(self):
        from translation_service import translate_with_ai
        data = request.json
        text = data.get('text', '')
        source_lang = data.get('source_lang', 'zh')
        target_lang = data.get('target_lang', 'en')

        if not text:
            return {'success': False, 'message': 'Text is required'}, 400

        translated = translate_with_ai(text, source_lang, target_lang)

        if translated:
            return {
                'success': True,
                'data': {
                    'original': text,
                    'translated': translated,
                    'source_lang': source_lang,
                    'target_lang': target_lang
                }
            }
        else:
            return {'success': False, 'message': 'Translation failed'}, 500

@admin_ns.route('/articles/<string:id>/translate')
class AdminArticleTranslate(Resource):
    def post(self, id):
        from translation_service import translate_article

        article = Article.query.get_or_404(id)
        data = request.json or {}
        target_lang = data.get('target_lang', 'both')

        success = translate_article(article, target_lang)

        if success:
            db.session.commit()
            return {
                'success': True,
                'message': 'Article translated successfully',
                'data': {
                    'id': article.id,
                    'title_en': article.title_en,
                    'title_zh': article.title_zh
                }
            }
        else:
            return {'success': False, 'message': 'Translation failed'}, 500

# AI重写API端点
rewrite_model = api.model('Rewrite', {
    'lang': fields.String(description='语言 (zh/en)', default='zh'),
})

@admin_ns.route('/articles/<string:id>/rewrite')
class AdminArticleRewrite(Resource):
    @admin_ns.expect(rewrite_model)
    def post(self, id):
        from scheduler import rewrite_article_with_ai

        article = Article.query.get_or_404(id)
        data = request.json or {}
        lang = data.get('lang', 'zh')

        success = rewrite_article_with_ai(article, lang)

        if success:
            article.is_ai_rewritten = True
            article.ai_rewrite_count = (article.ai_rewrite_count or 0) + 1
            article.ai_rewrite_date = datetime.utcnow()
            db.session.commit()
            return {
                'success': True,
                'message': 'Article rewritten successfully',
                'data': {
                    'id': article.id,
                    'title_en': article.title_en,
                    'title_zh': article.title_zh,
                    'summary_en': article.summary_en,
                    'summary_zh': article.summary_zh
                }
            }
        else:
            return {'success': False, 'message': 'Rewrite failed'}, 500

@admin_ns.route('/rewrite/batch')
class AdminBatchRewrite(Resource):
    def post(self):
        from scheduler import daily_rewrite_task

        try:
            daily_rewrite_task()
            return {
                'success': True,
                'message': 'Batch rewrite task completed'
            }
        except Exception as e:
            logger.error(f'Batch rewrite failed: {e}')
            return {'success': False, 'message': str(e)}, 500

@admin_ns.route('/rewrite/status')
class AdminRewriteStatus(Resource):
    def get(self):
        """获取AI重写任务状态"""
        from datetime import date
        
        try:
            today = datetime.utcnow().date()
            
            total_articles = Article.query.filter(
                Article.publish_date >= datetime.utcnow() - timedelta(days=30)
            ).count()
            
            rewritten_today = Article.query.filter(
                Article.publish_date >= datetime.utcnow() - timedelta(days=30),
                Article.ai_rewrite_date >= datetime.combine(today, datetime.min.time())
            ).count()
            
            pending_rewrite = Article.query.filter(
                Article.publish_date >= datetime.utcnow() - timedelta(days=30),
                db.or_(
                    Article.ai_rewrite_date == None,
                    Article.ai_rewrite_date < datetime.combine(today, datetime.min.time())
                )
            ).count()
            
            recent_rewrites = Article.query.filter(
                Article.ai_rewrite_date >= datetime.utcnow() - timedelta(hours=24)
            ).order_by(Article.ai_rewrite_date.desc()).limit(10).all()
            
            return {
                'success': True,
                'data': {
                    'total_articles': total_articles,
                    'rewritten_today': rewritten_today,
                    'pending_rewrite': pending_rewrite,
                    'recent_rewrites': [
                        {
                            'id': a.id,
                            'title': a.title_zh or a.title_en or a.title,
                            'rewrite_count': a.ai_rewrite_count,
                            'rewrite_date': a.ai_rewrite_date.isoformat() if a.ai_rewrite_date else None,
                            'content_length': len(a.content_zh) if a.content_zh else 0
                        } for a in recent_rewrites
                    ]
                }
            }
        except Exception as e:
            logger.error(f'Failed to get rewrite status: {e}')
            return {'success': False, 'message': str(e)}, 500

if __name__ == '__main__':
    with app.app_context():
        # 不再每次启动时删除表，保留现有数据
        # db.drop_all()
        # db.create_all()
        try:
            db.create_all()
        except Exception as e:
            logger.warning(f'Tables might already exist: {e}')
        
        # 跳过初始化默认分类和文章，直接使用现有数据
        # 初始化默认分类
        # default_categories = [
        #     {'name': '营养健康', 'slug': 'nutrition-health'},
        #     {'name': '运动健身', 'slug': 'fitness-exercise'},
        #     {'name': '心理健康', 'slug': 'mental-health'},
        #     {'name': '疾病预防', 'slug': 'disease-prevention'},
        #     {'name': '健康科技', 'slug': 'health-technology'}
        # ]
        
        # for cat_data in default_categories:
        #     category = Category(
        #         name=cat_data['name'],
        #         slug=cat_data['slug']
        #     )
        #     db.session.add(category)
        
        # db.session.commit()
        
        # 跳过初始化默认文章
        default_articles = [
            {
                'title_en': 'The Importance of a Balanced Diet',
                'title_zh': '均衡饮食的重要性',
                'content_en': 'A balanced diet is essential for maintaining good health. It provides the body with the necessary nutrients, vitamins, and minerals needed for optimal functioning. A balanced diet includes a variety of foods from all food groups, including fruits, vegetables, whole grains, lean proteins, and healthy fats.',
                'content_zh': '均衡饮食对保持健康至关重要。它为身体提供必要的营养、维生素和矿物质，以实现最佳功能。均衡饮食包括来自所有食物组的各种食物，包括水果、蔬菜、全谷物、瘦肉蛋白和健康脂肪。',
                'summary_en': 'Learn about the importance of a balanced diet for maintaining good health.',
                'summary_zh': '了解均衡饮食对保持健康的重要性。',
                'category_id': 1,
                'author': 'Health Expert',
                'publish_date': datetime.utcnow()
            },
            {
                'title_en': 'How to Stay Active and Fit',
                'title_zh': '如何保持活跃和健康',
                'content_en': 'Regular physical activity is crucial for maintaining a healthy lifestyle. It helps to improve cardiovascular health, strengthen muscles and bones, and boost mood and energy levels. Aim for at least 150 minutes of moderate-intensity exercise per week.',
                'content_zh': '定期体育活动对维持健康生活方式至关重要。它有助于改善心血管健康，增强肌肉和骨骼，提高情绪和能量水平。目标是每周至少进行150分钟的中等强度运动。',
                'summary_en': 'Discover tips for staying active and maintaining fitness.',
                'summary_zh': '发现保持活跃和维持健康的技巧。',
                'category_id': 2,
                'author': 'Fitness Trainer',
                'publish_date': datetime.utcnow()
            },
            {
                'title_en': 'Managing Stress for Better Mental Health',
                'title_zh': '管理压力以改善心理健康',
                'content_en': 'Stress is a normal part of life, but excessive stress can have negative effects on mental and physical health. Learning to manage stress through techniques such as meditation, deep breathing, and regular exercise can help improve overall well-being.',
                'content_zh': '压力是生活的正常部分，但过度压力会对心理和身体健康产生负面影响。通过冥想、深呼吸和定期运动等技术学习管理压力，可以帮助改善整体健康。',
                'summary_en': 'Explore strategies for managing stress and improving mental health.',
                'summary_zh': '探索管理压力和改善心理健康的策略。',
                'category_id': 3,
                'author': 'Mental Health Professional',
                'publish_date': datetime.utcnow()
            },
            {
                'title_en': 'Preventing Common Diseases',
                'title_zh': '预防常见疾病',
                'content_en': 'Prevention is better than cure when it comes to many common diseases. Simple lifestyle changes such as regular exercise, a healthy diet, adequate sleep, and regular check-ups can help prevent many common health conditions.',
                'content_zh': '对于许多常见疾病，预防胜于治疗。简单的生活方式改变，如定期运动、健康饮食、充足睡眠和定期检查，可以帮助预防许多常见健康状况。',
                'summary_en': 'Learn about preventive measures for common diseases.',
                'summary_zh': '了解常见疾病的预防措施。',
                'category_id': 4,
                'author': 'Medical Doctor',
                'publish_date': datetime.utcnow()
            },
            {
                'title_en': 'Latest Advances in Health Technology',
                'title_zh': '健康科技的最新进展',
                'content_en': 'Health technology is rapidly evolving, with new innovations that can help improve health outcomes. From wearable devices that track health metrics to telemedicine services that provide remote care, technology is transforming the healthcare landscape.',
                'content_zh': '健康科技正在快速发展，新的创新可以帮助改善健康结果。从跟踪健康指标的可穿戴设备到提供远程护理的远程医疗服务，技术正在改变医疗保健格局。',
                'summary_en': 'Discover the latest advances in health technology.',
                'summary_zh': '发现健康科技的最新进展。',
                'category_id': 5,
                'author': 'Health Tech Expert',
                'publish_date': datetime.utcnow()
            }
        ]
        
        for article_data in default_articles:
            article = Article(
                title_en=article_data['title_en'],
                title_zh=article_data['title_zh'],
                content_en=article_data['content_en'],
                content_zh=article_data['content_zh'],
                summary_en=article_data['summary_en'],
                summary_zh=article_data['summary_zh'],
                category_id=article_data['category_id'],
                author=article_data['author'],
                publish_date=article_data['publish_date'],
                view_count=0,
                like_count=0,
                share_count=0
            )
            db.session.add(article)
        
        db.session.commit()
        
        # 启动调度器
        scheduler.start()
        logger.info('Scheduled task initialized: Collect articles from all active sources at 1:00 AM daily')
    
    @app.route('/health', methods=['GET'])
    def health_check():
        return jsonify({
            'status': 'healthy',
            'service': 'content-service',
            'version': '1.0.0'
        })
    
    try:
        app.run(host='0.0.0.0', port=Config.PORT, debug=True)
    finally:
        # 关闭调度器
        scheduler.shutdown()
        logger.info('Scheduled task stopped')
