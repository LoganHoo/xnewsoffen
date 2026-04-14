#!/usr/bin/env python3
"""
添加最后4个采集源以达到50个目标
"""
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), 'services/content-service'))

from app import app, db
from models import ArticleSource
from datetime import datetime

def add_final_sources():
    """添加最后4个采集源"""
    with app.app_context():
        # 检查当前采集源数量
        existing_count = ArticleSource.query.count()
        target_count = 50
        sources_to_add = target_count - existing_count
        
        if existing_count >= target_count:
            print(f"数据库中已有 {existing_count} 个采集源，已达到目标数量 {target_count}")
            return
        
        print(f"当前采集源数量: {existing_count}，目标: {target_count}，需要添加: {sources_to_add}")
        
        # 定义最后4个采集源
        sources = [
            {
                'name': 'Harvard Health',
                'url': 'https://www.health.harvard.edu/blog/feed',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 15}'
            },
            {
                'name': 'Johns Hopkins Health',
                'url': 'https://www.hopkinsmedicine.org/health/rss',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 15}'
            },
            {
                'name': ' Cleveland Clinic 健康资讯',
                'url': 'https://health.clevelandclinic.org/rss',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 20}'
            },
            {
                'name': ' Mayo Clinic 健康',
                'url': 'https://newsnetwork.mayoclinic.org/category/health/feed',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 20}'
            }
        ]
        
        # 添加采集源到数据库
        added_count = 0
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
            added_count += 1
            
        db.session.commit()
        final_count = existing_count + added_count
        print(f"成功添加 {added_count} 个新采集源，总数: {final_count}")

if __name__ == '__main__':
    add_final_sources()