from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_restx import Api, Resource, fields
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from config import Config
from models import db, User
from datetime import timedelta

app = Flask(__name__)
app.config.from_object(Config)
app.config['JWT_SECRET_KEY'] = Config.JWT_SECRET_KEY
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)
CORS(app)

db.init_app(app)
jwt = JWTManager(app)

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

user_model = api.model('User', {
    'id': fields.Integer(description='用户ID'),
    'username': fields.String(description='用户名'),
    'email': fields.String(description='邮箱'),
    'firstName': fields.String(description='名'),
    'lastName': fields.String(description='姓'),
    'avatar': fields.String(description='头像'),
    'bio': fields.String(description='个人简介'),
    'preferredLanguage': fields.String(description='首选语言'),
    'isActive': fields.Boolean(description='是否激活'),
    'createdAt': fields.String(description='创建时间')
})

register_model = api.model('Register', {
    'username': fields.String(required=True, description='用户名'),
    'email': fields.String(required=True, description='邮箱'),
    'password': fields.String(required=True, description='密码'),
    'firstName': fields.String(description='名'),
    'lastName': fields.String(description='姓')
})

login_model = api.model('Login', {
    'username': fields.String(required=True, description='用户名'),
    'password': fields.String(required=True, description='密码')
})

@ns.route('/health')
class HealthCheck(Resource):
    def get(self):
        return {'success': True, 'message': 'User Service is healthy'}

@ns.route('/users')
class UserList(Resource):
    @jwt_required()
    def get(self):
        users = User.query.limit(10).all()
        return {
            'success': True,
            'data': {
                'users': [user.to_dict() for user in users]
            }
        }

@ns.route('/register')
class Register(Resource):
    @ns.expect(register_model)
    def post(self):
        data = request.get_json()
        
        if User.query.filter_by(username=data['username']).first():
            return {'success': False, 'message': '用户名已存在'}, 400
        
        if User.query.filter_by(email=data['email']).first():
            return {'success': False, 'message': '邮箱已被注册'}, 400
        
        user = User(
            username=data['username'],
            email=data['email'],
            first_name=data.get('firstName'),
            last_name=data.get('lastName')
        )
        user.set_password(data['password'])
        
        try:
            db.session.add(user)
            db.session.commit()
            
            access_token = create_access_token(identity=user.id)
            
            return {
                'success': True,
                'message': '注册成功',
                'data': {
                    'user': user.to_dict(),
                    'token': access_token
                }
            }, 201
        except Exception as e:
            db.session.rollback()
            return {'success': False, 'message': f'注册失败: {str(e)}'}, 500

@ns.route('/login')
class Login(Resource):
    @ns.expect(login_model)
    def post(self):
        data = request.get_json()
        
        user = User.query.filter_by(username=data['username']).first()
        
        if not user or not user.check_password(data['password']):
            return {'success': False, 'message': '用户名或密码错误'}, 401
        
        if not user.is_active:
            return {'success': False, 'message': '账户已被禁用'}, 403
        
        access_token = create_access_token(identity=user.id)
        
        return {
            'success': True,
            'message': '登录成功',
            'data': {
                'user': user.to_dict(),
                'token': access_token
            }
        }

@ns.route('/me')
class CurrentUser(Resource):
    @jwt_required()
    def get(self):
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return {'success': False, 'message': '用户不存在'}, 404
        
        return {
            'success': True,
            'data': {
                'user': user.to_dict()
            }
        }

with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=Config.PORT, debug=True)
