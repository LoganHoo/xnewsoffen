#!/usr/bin/env python3
"""
扩展数据采集源配置脚本 - 添加50个采集源
"""
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), 'services/content-service'))

from app import app, db
from models import ArticleSource
from datetime import datetime

def add_extended_sources():
    """添加50个数据采集源"""
    with app.app_context():
        # 检查现有采集源数量
        existing_count = ArticleSource.query.count()
        target_count = 50
        sources_to_add = target_count - existing_count
        
        if existing_count >= target_count:
            print(f"数据库中已有 {existing_count} 个采集源，已达到目标数量 {target_count}")
            return
        
        print(f"当前采集源数量: {existing_count}，目标: {target_count}，需要添加: {sources_to_add}")
        
        # 定义50个采集源
        sources = [
            # 健康类RSS源 (15个)
            {
                'name': 'WHO健康资讯',
                'url': 'https://www.who.int/rss-feeds/news/en',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 20}'
            },
            {
                'name': 'CDC健康警报',
                'url': 'https://emergency.cdc.gov/rss/office',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 15}'
            },
            {
                'name': 'NIH健康新闻',
                'url': 'https://newsinhealth.nih.gov/news-releases/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 20}'
            },
            {
                'name': 'Mayo Clinic健康',
                'url': 'https://newsnetwork.mayoclinic.org/category/health/feed',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 15}'
            },
            {
                'name': 'WebMD健康资讯',
                'url': 'https://www.webmd.com/rss2/health_news.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 25}'
            },
            {
                'name': 'HealthLine新闻',
                'url': 'https://www.healthline.com/health/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 20}'
            },
            {
                'name': 'Medical News Today',
                'url': 'https://www.medicalnewstoday.com/rss/medical.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 20}'
            },
            {
                'name': '中国健康网',
                'url': 'https://www.cn-healthcare.com/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 20}'
            },
            {
                'name': '39健康网',
                'url': 'https://www.39.net/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 25}'
            },
            {
                'name': '家庭医生在线',
                'url': 'https://www.familydoctor.com.cn/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 20}'
            },
            {
                'name': '三九健康网',
                'url': 'https://www.999.com.cn/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 20}'
            },
            {
                'name': '人民网健康频道',
                'url': 'http://health.people.com.cn/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 30}'
            },
            {
                'name': '新华网健康',
                'url': 'http://www.xinhuanet.com/health/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 25}'
            },
            {
                'name': '生命时报',
                'url': 'https://www.lifetimes.cn/rss/health.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 20}'
            },
            {
                'name': '健康时报',
                'url': 'https://www.jksb.com.cn/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 25}'
            },
            
            # 医疗类RSS源 (15个)
            {
                'name': 'NEJM医学期刊',
                'url': 'https://www.nejm.org/action/showFeed?contentType=NEJMToc&format=rss',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 7200,
                'config': '{"language": "en", "max_articles": 10}'
            },
            {
                'name': 'The Lancet医学期刊',
                'url': 'https://www.thelancet.com/rss/',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 7200,
                'config': '{"language": "en", "max_articles": 10}'
            },
            {
                'name': 'JAMA医学期刊',
                'url': 'https://jamanetwork.com/rss/news?topic=10',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 7200,
                'config': '{"language": "en", "max_articles": 10}'
            },
            {
                'name': 'BMJ医学期刊',
                'url': 'https://www.bmj.com/content/rss/current',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 7200,
                'config': '{"language": "en", "max_articles": 10}'
            },
            {
                'name': 'PubMed健康研究',
                'url': 'https://www.ncbi.nlm.nih.gov/feed/rss.cgi?ChanKey=HealthNews',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 7200,
                'config': '{"language": "en", "max_articles": 15}'
            },
            {
                'name': 'MedPage医学新闻',
                'url': 'https://www.medpagetoday.com/rss/mvp.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 20}'
            },
            {
                'name': 'Medscape医学资讯',
                'url': 'https://www.medscape.com/rss/public/904',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 25}'
            },
            {
                'name': '丁香园',
                'url': 'https://www.dxy.cn/rss',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 30}'
            },
            {
                'name': '医脉通',
                'url': 'https://news.yimei.cn/rss',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 20}'
            },
            {
                'name': '健康界',
                'url': 'https://www.cn-healthcare.com/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 25}'
            },
            {
                'name': '中国医疗信息网',
                'url': 'https://www.cnmi.com.cn/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 20}'
            },
            {
                'name': '华夏医疗网',
                'url': 'https://www.hxyxw.com/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 25}'
            },
            
            # 科研类RSS源 (10个)
            {
                'name': 'Nature健康科学',
                'url': 'https://www.nature.com/nature/articles?type=health&format=rss',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 7200,
                'config': '{"language": "en", "max_articles": 15}'
            },
            {
                'name': 'Science健康研究',
                'url': 'https://www.science.org/rss/news',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 7200,
                'config': '{"language": "en", "max_articles": 15}'
            },
            {
                'name': 'EurekAlert医学科学',
                'url': 'https://www.eurekalert.org/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 7200,
                'config': '{"language": "en", "max_articles": 10}'
            },
            {
                'name': 'ScienceDaily健康新闻',
                'url': 'https://www.sciencedaily.com/releases/health.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 7200,
                'config': '{"language": "en", "max_articles": 15}'
            },
            {
                'name': 'Phys.org健康研究',
                'url': 'https://phys.org/rss-feed.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 7200,
                'config': '{"language": "en", "max_articles": 15}'
            },
            {
                'name': '中科院健康科学',
                'url': 'https://health.cas.cn/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 7200,
                'config': '{"language": "zh", "max_articles": 20}'
            },
            {
                'name': '中国疾控中心',
                'url': 'https://www.chinacdc.cn/jkzt/crb/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 25}'
            },
            {
                'name': '中国医学科学院',
                'url': 'https://www.cams.ac.cn/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 7200,
                'config': '{"language": "zh", "max_articles": 15}'
            },
            
            # 生活方式类RSS源 (10个)
            {
                'name': 'Mindful健康生活',
                'url': 'https://www.mindful.org/health-wellness/feed',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 20}'
            },
            {
                'name': 'Wellness Mama健康育儿',
                'url': 'https://www.wellnessmama.com/feed',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 25}'
            },
            {
                'name': 'Verywell健康生活',
                'url': 'https://www.verywell.com/health/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "en", "max_articles": 20}'
            },
            {
                'name': '健康生活网',
                'url': 'https://www.health.com.cn/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 30}'
            },
            {
                'name': '养生中国',
                'url': 'https://www.yangsheng.com.cn/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 25}'
            },
            {
                'name': '中华养生网',
                'url': 'https://www.yangsheng.net.cn/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 20}'
            },
            {
                'name': '健康饮食网',
                'url': 'https://www.jkfood.com/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 25}'
            },
            {
                'name': '运动健康',
                'url': 'https://www.sportshealth.cn/rss.xml',
                'source_type': 'rss',
                'is_active': True,
                'collection_interval': 3600,
                'config': '{"language": "zh", "max_articles": 20}'
            }
        ]
        
        # 只添加需要的数量
        sources_to_add = sources[:sources_to_add]
        
        # 添加采集源到数据库
        added_count = 0
        for source_data in sources_to_add:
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
            
            if added_count % 10 == 0:
                print(f"已添加 {added_count}/{sources_to_add} 个采集源...")
        
        db.session.commit()
        final_count = existing_count + added_count
        print(f"成功添加 {added_count} 个新采集源，总数: {final_count}")
        
        # 按类别统计
        health_count = sum(1 for s in sources_to_add if '健康' in s['name'] or 'health' in s['name'].lower())
        medical_count = sum(1 for s in sources_to_add if '医学' in s['name'] or 'medical' in s['name'].lower())
        research_count = sum(1 for s in sources_to_add if '科学' in s['name'] or 'nature' in s['name'].lower() or 'science' in s['name'].lower())
        lifestyle_count = sum(1 for s in sources_to_add if '生活' in s['name'] or 'wellness' in s['name'].lower() or '养生' in s['name'])
        
        print(f"采集源分类统计:")
        print(f"  - 健康类: {health_count} 个")
        print(f"  - 医疗类: {medical_count} 个")
        print(f"  - 科研类: {research_count} 个")
        print(f"  - 生活方式类: {lifestyle_count} 个")

if __name__ == '__main__':
    add_extended_sources()