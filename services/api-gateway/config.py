import os
from dotenv import load_dotenv

load_dotenv('../../.env')

class Config:
    CONTENT_SERVICE_URL = os.getenv('CONTENT_SERVICE_URL', 'http://localhost:5007')
    USER_SERVICE_URL = os.getenv('USER_SERVICE_URL', 'http://localhost:5008')
    SEARCH_SERVICE_URL = os.getenv('SEARCH_SERVICE_URL', 'http://localhost:5009')
    RECOMMENDATION_SERVICE_URL = os.getenv('RECOMMENDATION_SERVICE_URL', 'http://localhost:5010')
    PORT = int(os.getenv('PORT', os.getenv('API_GATEWAY_PORT', 5005)))
