import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SQLALCHEMY_DATABASE_URI = os.getenv(
        'DATABASE_URL',
        'mysql+pymysql://root:root@localhost:3306/health_news'
    )
    REDIS_URL = os.getenv('REDIS_URL', 'redis://localhost:6379/0')
    PORT = int(os.getenv('RECOMMENDATION_SERVICE_PORT', 5004))
