#!/usr/bin/env python3
"""
更新采集源为可访问的RSS源
"""
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), 'services/content-service'))

from app import app, db
from models import ArticleSource
from datetime import datetime

def update_rss_sources():
    """更新采集源为可访问的RSS源"""
    with app.app_context():
        # 获取所有采集源
        sources = ArticleSource.query.all()
        
        # 定义可访问的RSS源
        accessible_sources = [
            {
                'name': 'BBC健康新闻',
                'url': 'https://www.bbc.com/news/health',
                'source_type': 'web',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"selector": "h3.gs-c-promo-heading__title", "link_selector": "a.gs-c-promo-heading", "base_url": "https://www.bbc.com"}'
            },
            {
                'name': 'NHS健康资讯',
                'url': 'https://www.nhs.uk/news/Pages/NewsArticles.aspx',
                'source_type': 'web',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"selector": "h3.nhsuk-u-visually-hidden", "link_selector": "a", "base_url": "https://www.nhs.uk"}'
            },
            {
                'name': 'Medical News Today',
                'url': 'https://www.medicalnewstoday.com/',
                'source_type': 'web',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"selector": "h3.css-1idj2f4", "link_selector": "a.css-1idj2f4", "base_url": "https://www.medicalnewstoday.com"}'
            },
            {
                'name': 'Health.com健康资讯',
                'url': 'https://www.health.com/',
                'source_type': 'web',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"selector": "h3.item-title", "link_selector": "a.item-title", "base_url": "https://www.health.com"}'
            },
            {
                'name': 'WebMD健康资讯',
                'url': 'https://www.webmd.com/',
                'source_type': 'web',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"selector": "h3.headline-text", "link_selector": "a.headline-text", "base_url": "https://www.webmd.com"}'
            },
            {
                'name': 'CNN健康',
                'url': 'https://www.cnn.com/health',
                'source_type': 'web',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"selector": "h3.container__headline-text", "link_selector": "a.container__headline-link", "base_url": "https://www.cnn.com"}'
            },
            {
                'name': '新华网健康',
                'url': 'http://www.xinhuanet.com/health/',
                'source_type': 'web',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"selector": "h3.tit", "link_selector": "a", "base_url": "http://www.xinhuanet.com"}'
            },
            {
                'name': '人民网健康',
                'url': 'http://health.people.com.cn/',
                'source_type': 'web',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"selector": "h3", "link_selector": "a", "base_url": "http://health.people.com.cn"}'
            },
            {
                'name': '39健康网',
                'url': 'https://www.39.net/',
                'source_type': 'web',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"selector": "h3", "link_selector": "a", "base_url": "https://www.39.net"}'
            },
            {
                'name': '家庭医生在线',
                'url': 'https://www.familydoctor.com.cn/',
                'source_type': 'web',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"selector": "h3", "link_selector": "a", "base_url": "https://www.familydoctor.com.cn"}'
            }
        ]
        
        # 更新前10个采集源为可访问的源
        updated_count = 0
        for i, source in enumerate(sources[:10]):
            if i < len(accessible_sources):
                new_source = accessible_sources[i]
                source.name = new_source['name']
                source.url = new_source['url']
                source.source_type = new_source['source_type']
                source.is_active = new_source['is_active']
                source.collection_interval = new_source['collection_interval']
                source.config = new_source['config']
                updated_count += 1
                print(f"更新采集源 {i+1}: {new_source['name']}")
        
        db.session.commit()
        print(f"成功更新 {updated_count} 个采集源")
        
        # 创建示例文章数据用于测试
        create_sample_articles()

def create_sample_articles():
    """创建示例文章数据用于测试"""
    from models import Article, Category
    
    # 获取分类
    categories = Category.query.all()
    if not categories:
        print("没有找到分类，跳过创建示例文章")
        return
    
    # 创建示例文章
    sample_articles = [
        {
            'title_en': 'The Importance of Regular Exercise',
            'title_zh': '定期锻炼的重要性',
            'content_en': 'Regular exercise is crucial for maintaining good health. It helps improve cardiovascular health, strengthen muscles, and boost mental well-being. Studies show that people who exercise regularly have a lower risk of chronic diseases like heart disease, diabetes, and certain types of cancer.',
            'content_zh': '定期锻炼对维持良好健康至关重要。它有助于改善心血管健康，增强肌肉，提升心理健康。研究表明，定期锻炼的人患心脏病、糖尿病和某些类型癌症等慢性疾病的风险较低。',
            'summary_en': 'Regular exercise is essential for physical and mental health, reducing the risk of chronic diseases.',
            'summary_zh': '定期锻炼对身心健康至关重要，可降低慢性疾病风险。',
            'category_id': categories[0].id if len(categories) > 0 else 1,
            'author': 'Health Expert',
            'source_url': 'https://example.com/health/exercise',
            'is_collected': True,
            'collection_status': 'completed'
        },
        {
            'title_en': 'Healthy Eating Habits for Better Life',
            'title_zh': '健康饮食习惯，更好生活',
            'content_en': 'A balanced diet is the foundation of good health. Eating a variety of fruits, vegetables, whole grains, and lean proteins provides essential nutrients that your body needs. Limiting processed foods, sugar, and saturated fats can help prevent obesity and related health problems.',
            'content_zh': '均衡饮食是良好健康的基础。食用多种水果、蔬菜、全谷物和瘦蛋白，为身体提供必需的营养素。限制加工食品、糖和饱和脂肪有助于预防肥胖及相关健康问题。',
            'summary_en': 'A balanced diet with whole foods and limited processed items is key to preventing health issues.',
            'summary_zh': '富含全食物、限制加工品的均衡饮食是预防健康问题的关键。',
            'category_id': categories[1].id if len(categories) > 1 else 2,
            'author': 'Nutritionist',
            'source_url': 'https://example.com/health/nutrition',
            'is_collected': True,
            'collection_status': 'completed'
        },
        {
            'title_en': 'Managing Stress in Modern Life',
            'title_zh': '现代生活中的压力管理',
            'content_en': 'Chronic stress can have serious effects on both physical and mental health. Effective stress management techniques include regular exercise, mindfulness meditation, adequate sleep, and maintaining social connections. Learning to recognize stress triggers and developing coping strategies is essential.',
            'content_zh': '慢性压力可能对身心健康产生严重影响。有效的压力管理技巧包括定期锻炼、正念冥想、充足睡眠和维持社交联系。学会识别压力触发因素并制定应对策略至关重要。',
            'summary_en': 'Effective stress management through exercise, meditation, sleep, and social connections is vital for health.',
            'summary_zh': '通过锻炼、冥想、睡眠和社交联系进行有效压力管理对健康至关重要。',
            'category_id': categories[2].id if len(categories) > 2 else 3,
            'author': 'Psychologist',
            'source_url': 'https://example.com/health/stress',
            'is_collected': True,
            'collection_status': 'completed'
        }
    ]
    
    # 检查是否已有示例文章
    existing_count = Article.query.filter_by(is_collected=True).count()
    if existing_count >= len(sample_articles):
        print(f"已有 {existing_count} 篇示例文章，跳过创建")
        return
    
    # 添加示例文章
    added_count = 0
    for article_data in sample_articles:
        # 检查是否已存在
        existing = Article.query.filter_by(source_url=article_data['source_url']).first()
        if existing:
            continue
            
        article = Article(
            title_en=article_data['title_en'],
            title_zh=article_data['title_zh'],
            content_en=article_data['content_en'],
            content_zh=article_data['content_zh'],
            summary_en=article_data['summary_en'],
            summary_zh=article_data['summary_zh'],
            category_id=article_data['category_id'],
            author=article_data['author'],
            source_url=article_data['source_url'],
            is_collected=article_data['is_collected'],
            collection_status=article_data['collection_status'],
            publish_date=datetime.utcnow()
        )
        db.session.add(article)
        added_count += 1
    
    db.session.commit()
    print(f"成功添加 {added_count} 篇示例文章")

if __name__ == '__main__':
    update_rss_sources()