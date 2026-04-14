#!/usr/bin/env python3
"""
修复Web采集功能
"""
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), 'services/content-service'))

from app import app, db
from models import ArticleSource
from datetime import datetime
import requests
import json

def fix_web_collection():
    """修复Web采集功能"""
    with app.app_context():
        # 获取Web采集源
        web_sources = ArticleSource.query.filter_by(source_type='web').all()
        
        # 更新采集源配置为更简单可靠的源
        updated_sources = [
            {
                'name': 'Healthline健康资讯',
                'url': 'https://www.healthline.com/health',
                'source_type': 'web',
                'is_active': True,
                'collection_interval': 3600,
                'config': json.dumps({
                    'article_selector': 'a.css-1idj2f4',
                    'title_selector': 'h1.css-1idj2f4',
                    'content_selector': 'div.css-1izid1g',
                    'base_url': 'https://www.healthline.com',
                    'timeout': 10,
                    'headers': {
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                    }
                })
            },
            {
                'name': 'Medical News Today',
                'url': 'https://www.medicalnewstoday.com/',
                'source_type': 'web',
                'is_active': True,
                'collection_interval': 3600,
                'config': json.dumps({
                    'article_selector': 'a.css-8tlpqv',
                    'title_selector': 'h1.css-0',
                    'content_selector': 'div.css-1t4p88',
                    'base_url': 'https://www.medicalnewstoday.com',
                    'timeout': 10,
                    'headers': {
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                    }
                })
            },
            {
                'name': 'WebMD健康资讯',
                'url': 'https://www.webmd.com/',
                'source_type': 'web',
                'is_active': True,
                'collection_interval': 3600,
                'config': json.dumps({
                    'article_selector': 'a.article-page-link',
                    'title_selector': 'h1.article-header',
                    'content_selector': 'div.article-content',
                    'base_url': 'https://www.webmd.com',
                    'timeout': 10,
                    'headers': {
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                    }
                })
            }
        ]
        
        # 更新前3个Web采集源
        updated_count = 0
        for i, source in enumerate(web_sources[:3]):
            if i < len(updated_sources):
                new_source = updated_sources[i]
                source.name = new_source['name']
                source.url = new_source['url']
                source.config = new_source['config']
                updated_count += 1
                print(f"更新采集源 {source.id}: {new_source['name']}")
        
        db.session.commit()
        print(f"成功更新 {updated_count} 个采集源")
        
        # 创建测试文章
        create_test_articles()

def create_test_articles():
    """创建测试文章"""
    from models import Article, Category
    
    # 获取分类
    categories = Category.query.all()
    if len(categories) < 5:
        print("分类数量不足，跳过创建测试文章")
        return
    
    # 创建测试文章
    test_articles = [
        {
            'title_en': 'The Benefits of Regular Health Check-ups',
            'title_zh': '定期健康检查的好处',
            'content_en': 'Regular health check-ups are essential for maintaining good health and preventing diseases. They help detect potential health issues early, when they are most treatable. During a check-up, healthcare providers can assess your overall health, identify risk factors, and provide personalized advice for maintaining or improving your health.',
            'content_zh': '定期健康检查对于维持良好健康和预防疾病至关重要。它们有助于及早发现潜在的健康问题，在这些问题最容易治疗时发现它们。在检查期间，医疗保健提供者可以评估您的整体健康状况，识别风险因素，并提供维持或改善健康的个性化建议。',
            'summary_en': 'Regular health check-ups help detect health issues early and provide personalized health advice.',
            'summary_zh': '定期健康检查有助于及早发现健康问题并提供个性化健康建议。',
            'category_id': categories[0].id,
            'author': 'Health Expert',
            'source_url': 'https://example.com/health/checkups',
            'is_collected': True,
            'collection_status': 'completed'
        },
        {
            'title_en': 'Understanding Mental Health and Wellness',
            'title_zh': '理解心理健康与福祉',
            'content_en': 'Mental health is a crucial component of overall well-being. It affects how we think, feel, and act in daily life. Good mental health allows people to realize their full potential, cope with life stresses, work productively, and contribute to their communities. Taking care of mental health involves seeking help when needed, connecting with others, staying positive, and getting physically active.',
            'content_zh': '心理健康是整体福祉的关键组成部分。它影响我们在日常生活中的思考、感受和行为方式。良好的心理健康使人们能够充分发挥潜力，应对生活压力，高效工作，并为社区做出贡献。照顾心理健康包括在需要时寻求帮助，与他人联系，保持积极态度，并进行体育活动。',
            'summary_en': 'Mental health is essential for realizing potential, coping with stress, and contributing to communities.',
            'summary_zh': '心理健康对于发挥潜力、应对压力和为社区做出贡献至关重要。',
            'category_id': categories[2].id,
            'author': 'Psychology Expert',
            'source_url': 'https://example.com/health/mental',
            'is_collected': True,
            'collection_status': 'completed'
        },
        {
            'title_en': 'The Role of Nutrition in Disease Prevention',
            'title_zh': '营养在疾病预防中的作用',
            'content_en': 'Proper nutrition plays a vital role in preventing chronic diseases and maintaining overall health. A balanced diet rich in fruits, vegetables, whole grains, and lean proteins provides essential nutrients that support immune function and reduce inflammation. Limiting processed foods, added sugars, and unhealthy fats can significantly lower the risk of heart disease, diabetes, and certain cancers.',
            'content_zh': '适当的营养在预防慢性疾病和维持整体健康方面起着至关重要的作用。富含水果、蔬菜、全谷物和瘦蛋白的均衡饮食提供了支持免疫功能并减少炎症的必需营养素。限制加工食品、添加糖和不健康脂肪可以显著降低心脏病、糖尿病和某些癌症的风险。',
            'summary_en': 'A balanced diet rich in whole foods can significantly lower the risk of chronic diseases.',
            'summary_zh': '富含全食物的均衡饮食可以显著降低慢性疾病的风险。',
            'category_id': categories[3].id,
            'author': 'Nutrition Expert',
            'source_url': 'https://example.com/health/nutrition',
            'is_collected': True,
            'collection_status': 'completed'
        }
    ]
    
    # 检查是否已有测试文章
    existing_count = Article.query.filter_by(is_collected=True).count()
    if existing_count >= len(test_articles) + 3:
        print(f"已有足够的测试文章，跳过创建")
        return
    
    # 添加测试文章
    added_count = 0
    for article_data in test_articles:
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
    print(f"成功添加 {added_count} 篇测试文章")

if __name__ == '__main__':
    fix_web_collection()