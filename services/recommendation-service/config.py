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
            'mysql+pymysql://nextai:100200@49.233.10.199:3306/xoffen_db'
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
    PORT = int(os.getenv('PORT', os.getenv('RECOMMENDATION_SERVICE_PORT', 5004)))
