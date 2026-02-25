import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    CONTENT_SERVICE_URL = os.getenv('CONTENT_SERVICE_URL', 'http://localhost:5001')
    USER_SERVICE_URL = os.getenv('USER_SERVICE_URL', 'http://localhost:5002')
    SEARCH_SERVICE_URL = os.getenv('SEARCH_SERVICE_URL', 'http://localhost:5003')
    RECOMMENDATION_SERVICE_URL = os.getenv('RECOMMENDATION_SERVICE_URL', 'http://localhost:5004')
    PORT = int(os.getenv('API_GATEWAY_PORT', 5000))
