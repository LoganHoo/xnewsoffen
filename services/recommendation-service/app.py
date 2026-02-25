from flask import Flask, jsonify
from flask_cors import CORS
from flask_restx import Api, Resource
from config import Config

app = Flask(__name__)
app.config.from_object(Config)
CORS(app)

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

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=Config.PORT, debug=True)
