import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    TESTING = os.getenv('TESTING', 'False') == 'True'
    if TESTING:
        SQLALCHEMY_DATABASE_URI = 'sqlite:///:memory:'
    else:
        SQLALCHEMY_DATABASE_URI = os.getenv(
            'DATABASE_URL',
            'mysql+pymysql://root:root@localhost:3306/health_news'
        )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    # 根据数据库类型设置不同的引擎选项
    if SQLALCHEMY_DATABASE_URI.startswith('sqlite'):
        SQLALCHEMY_ENGINE_OPTIONS = {
            'pool_recycle': 3600,
            'pool_pre_ping': True,
        }
    else:
        SQLALCHEMY_ENGINE_OPTIONS = {
            'pool_recycle': 3600,
            'pool_pre_ping': True,
            'pool_size': 10,
            'max_overflow': 20,
        }
    REDIS_URL = os.getenv('REDIS_URL', 'redis://localhost:6379/0')
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'dev-secret-key')
    PORT = int(os.getenv('USER_SERVICE_PORT', 5002))
