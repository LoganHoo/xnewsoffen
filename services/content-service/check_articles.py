from models import Article
from config import Config
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# 创建数据库连接
engine = create_engine(Config.SQLALCHEMY_DATABASE_URI)
Session = sessionmaker(bind=engine)
session = Session()

try:
    # 查询所有文章
    articles = session.query(Article).all()
    print('Articles found:', len(articles))
    
    for i, article in enumerate(articles):
        print(f'\n{i+1}. {article.title_zh[:50]}... (ID: {article.id})')
        print(f'   Content length (zh): {len(article.content_zh)}')
        print(f'   Content length (en): {len(article.content_en)}')
        print(f'   Content preview (zh): {article.content_zh[:100]}...')
        print(f'   Is AI rewritten: {article.is_ai_rewritten}')
finally:
    # 关闭会话
    session.close()