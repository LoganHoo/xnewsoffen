from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_restx import Api, Resource
from config import Config
from models import db, Article, Category
from datetime import datetime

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
                        'summary': a.summary_zh,
                        'coverImage': a.cover_image,
                        'author': a.author,
                        'publishDate': a.publish_date.isoformat() if a.publish_date else None,
                        'viewCount': a.view_count
                    } for a in articles
                ]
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
                        'slug': c.slug
                    } for c in categories
                ]
            }
        }

with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=Config.PORT, debug=True)
