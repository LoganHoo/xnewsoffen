from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
from config import Config

app = Flask(__name__)
CORS(app)

def proxy_request(service_url, path):
    url = f"{service_url}{path}"
    try:
        response = requests.request(
            method=request.method,
            url=url,
            headers={key: value for key, value in request.headers if key != 'Host'},
            data=request.get_data(),
            cookies=request.cookies,
            allow_redirects=False,
            params=request.args
        )
        return (response.content, response.status_code, response.headers.items())
    except requests.exceptions.RequestException as e:
        return jsonify({'success': False, 'error': str(e)}), 503

@app.route('/api/v1/content/<path:path>', methods=['GET', 'POST', 'PUT', 'DELETE'])
def content_proxy(path):
    return proxy_request(Config.CONTENT_SERVICE_URL, f'/api/v1/{path}')

@app.route('/api/v1/user/<path:path>', methods=['GET', 'POST', 'PUT', 'DELETE'])
def user_proxy(path):
    return proxy_request(Config.USER_SERVICE_URL, f'/api/v1/{path}')

@app.route('/api/v1/search/<path:path>', methods=['GET', 'POST'])
def search_proxy(path):
    return proxy_request(Config.SEARCH_SERVICE_URL, f'/api/v1/{path}')

@app.route('/api/v1/recommendation/<path:path>', methods=['GET'])
def recommendation_proxy(path):
    return proxy_request(Config.RECOMMENDATION_SERVICE_URL, f'/api/v1/{path}')

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'success': True, 'message': 'API Gateway is healthy'})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=Config.PORT, debug=True)
