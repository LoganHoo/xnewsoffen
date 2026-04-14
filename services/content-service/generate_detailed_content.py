import requests
import json
from models import Article
from config import Config
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from datetime import datetime

# 创建数据库连接
engine = create_engine(Config.SQLALCHEMY_DATABASE_URI)
Session = sessionmaker(bind=engine)
session = Session()

def generate_detailed_content(title, content):
    """使用Chain-of-Thought策略生成详细内容"""
    try:
        url = 'http://localhost:7002/api/ai/generate-cot'
        payload = {
            "topic": f"{title}: {content[:100]}...",
            "audience": "一般读者",
            "language": "zh",
            "style": "professional"
        }
        
        response = requests.post(url, json=payload, timeout=120)
        
        if response.status_code == 200:
            result = response.json()
            if result.get('success'):
                return result.get('final_content', {})
        
        return None
    except Exception as e:
        print(f"Error generating content: {e}")
        return None

try:
    # 查询所有文章
    articles = session.query(Article).all()
    print('Articles found:', len(articles))
    
    for i, article in enumerate(articles):
        print(f'\nProcessing article {i+1}/{len(articles)}: {article.title_zh[:50]}...')
        print(f'Current content length: zh={len(article.content_zh)}, en={len(article.content_en)}')
        
        # 生成详细内容
        print('Generating detailed content...')
        content_result = generate_detailed_content(article.title_zh, article.content_zh)
        
        if content_result:
            # 更新文章内容
            article.content_zh = content_result.get('content_zh', article.content_zh)
            article.content_en = content_result.get('content_en', article.content_en)
            article.summary_zh = content_result.get('summary', article.summary_zh)
            article.keywords = ','.join(content_result.get('primary_keywords', []))
            article.is_ai_rewritten = True
            article.ai_rewrite_count += 1
            article.ai_rewrite_date = datetime.utcnow()
            
            # 提交更改
            session.commit()
            
            print('✅ Content updated successfully!')
            print(f'New content length: zh={len(article.content_zh)}, en={len(article.content_en)}')
        else:
            print('❌ Failed to generate content')
            
finally:
    # 关闭会话
    session.close()
    print('\nProcessing completed!')