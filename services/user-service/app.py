from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_restx import Api, Resource
from config import Config
from models import db, User

app = Flask(__name__)
app.config.from_object(Config)
CORS(app)

db.init_app(app)

api = Api(
    app,
    version='1.0',
    title='User Service API',
    description='用户服务 API',
    doc='/api/docs'
)

ns = api.namespace('api/v1', description='用户操作')

@ns.route('/health')
class HealthCheck(Resource):
    def get(self):
        return {'success': True, 'message': 'User Service is healthy'}

@ns.route('/users')
class UserList(Resource):
    def get(self):
        users = User.query.limit(10).all()
        return {
            'success': True,
            'data': {
                'users': [user.to_dict() for user in users]
            }
        }

with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=Config.PORT, debug=True)
