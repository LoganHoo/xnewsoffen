from models import Article
from config import Config
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from datetime import datetime

# 创建数据库连接
engine = create_engine(Config.SQLALCHEMY_DATABASE_URI)
Session = sessionmaker(bind=engine)
session = Session()

try:
    # 查询所有文章
    articles = session.query(Article).all()
    print('Articles found:', len(articles))
    
    for i, article in enumerate(articles):
        print(f'\nProcessing article {i+1}/{len(articles)}: {article.title_zh[:50]}...')
        print(f'Current content length: zh={len(article.content_zh)}, en={len(article.content_en)}')
        
        # 如果中文内容为空，复制英文内容到中文
        if len(article.content_zh) == 0 and len(article.content_en) > 0:
            print('Copying English content to Chinese...')
            article.content_zh = article.content_en
            article.summary_zh = article.content_en[:200] + '...' if len(article.content_en) > 200 else article.content_en
            session.commit()
            print('✅ Chinese content restored!')
            print(f'New content length: zh={len(article.content_zh)}')
            
finally:
    # 关闭会话
    session.close()
    print('\nProcessing completed!')