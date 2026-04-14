#!/usr/bin/env python3
"""
添加数据采集源配置脚本
"""
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), 'services/content-service'))

from app import app, db
from models import ArticleSource
from datetime import datetime

def add_sample_sources():
    """添加示例数据采集源"""
    with app.app_context():
        # 检查是否已有采集源
        existing_sources = ArticleSource.query.count()
        
        if existing_sources > 0:
            print(f"数据库中已有 {existing_sources} 个采集源，跳过添加")
            return
        
        # 添加示例RSS源
        sources = [
            {
                'name': '健康资讯RSS源',
                'url': 'https://www.who.int/rss-feeds/news/en',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,  # 1小时
                'config': '{"language": "en", "max_articles": 20}'
            },
            {
                'name': '中文健康资讯',
                'url': 'https://www.chp.org.cn/rss/node_277.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,  # 1小时
                'config': '{"language": "zh", "max_articles": 20}'
            },
            {
                'name': '医学新闻API',
                'url': 'https://newsapi.org/v2/everything?q=health&apiKey=DEMO_KEY',
                'source_type': 'api',
                'is_active': False,  # 需要真实API密钥
                'collection_interval': 7200,  # 2小时
                'config': '{"language": "en", "max_articles": 30}'
            }
        ]
        
        for source_data in sources:
            source = ArticleSource(
                name=source_data['name'],
                url=source_data['url'],
                source_type=source_data['source_type'],
                is_active=source_data['is_active'],
                collection_interval=source_data['collection_interval'],
                config=source_data['config'],
                created_at=datetime.utcnow()
            )
            db.session.add(source)
        
        db.session.commit()
        print(f"成功添加 {len(sources)} 个数据采集源")

if __name__ == '__main__':
    add_sample_sources()