from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_restx import Api, Resource
from config import Config
from models import db, Article

app = Flask(__name__)
app.config.from_object(Config)
CORS(app)

db.init_app(app)

api = Api(
    app,
    version='1.0',
    title='Search Service API',
    description='搜索服务 API',
    doc='/api/docs'
)

ns = api.namespace('api/v1', description='搜索操作')

@ns.route('/health')
class HealthCheck(Resource):
    def get(self):
        return {'success': True, 'message': 'Search Service is healthy'}

@ns.route('/search')
class ArticleSearch(Resource):
    def get(self):
        query = request.args.get('q', '').strip()
        language = request.args.get('lang', 'zh')
        limit = min(int(request.args.get('limit', 20)), 50)
        
        if not query:
            return {
                'success': False,
                'error': {'code': 'MISSING_QUERY', 'message': 'Search query is required'}
            }, 400
        
        articles_query = Article.query
        
        if language == 'zh':
            articles_query = articles_query.filter(
                db.or_(
                    Article.title_zh.contains(query),
                    Article.content_zh.contains(query),
                    Article.summary_zh.contains(query)
                )
            )
        else:
            articles_query = articles_query.filter(
                db.or_(
                    Article.title_en.contains(query),
                    Article.content_en.contains(query),
                    Article.summary_en.contains(query)
                )
            )
        
        articles = articles_query.order_by(
            Article.view_count.desc()).limit(limit).all()
        
        return {
            'success': True,
            'data': {
                'query': query,
                'count': len(articles),
                'articles': [article.to_dict() for article in articles]
            }
        }

with app.app_context():
    pass

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=Config.PORT, debug=True)
