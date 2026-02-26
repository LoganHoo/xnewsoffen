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
    title='Recommendation Service API',
    description='推荐服务 API',
    doc='/api/docs'
)

ns = api.namespace('api/v1', description='推荐操作')

@ns.route('/health')
class HealthCheck(Resource):
    def get(self):
        return {'success': True, 'message': 'Recommendation Service is healthy'}

@ns.route('/recommendations/trending')
class TrendingRecommendations(Resource):
    def get(self):
        limit = min(int(request.args.get('limit', 10)), 50)
        articles = Article.query.order_by(Article.view_count.desc()).limit(limit).all()
        return {
            'success': True,
            'data': {
                'type': 'trending',
                'count': len(articles),
                'articles': [article.to_dict() for article in articles]
            }
        }

@ns.route('/recommendations/latest')
class LatestRecommendations(Resource):
    def get(self):
        limit = min(int(request.args.get('limit', 10)), 50)
        articles = Article.query.order_by(Article.publish_date.desc()).limit(limit).all()
        return {
            'success': True,
            'data': {
                'type': 'latest',
                'count': len(articles),
                'articles': [article.to_dict() for article in articles]
            }
        }

with app.app_context():
    pass

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=Config.PORT, debug=True)
