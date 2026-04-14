#!/usr/bin/env python3
"""
批量创建健康资讯采集源
包含50个国内外权威健康资讯RSS源
"""

import requests
import json
import time

API_BASE = "http://localhost:5007/api/v1/admin"

# 50个国内外健康资讯源
HEALTH_SOURCES = [
    # 国际权威健康组织 (15个)
    {"name": "WHO News", "url": "https://www.who.int/rss-feeds/news-english.xml", "source_type": "rss", "country": "global"},
    {"name": "CDC Health Alert", "url": "https://tools.cdc.gov/api/v2/resources/media/132608.rss", "source_type": "rss", "country": "us"},
    {"name": "NIH News", "url": "https://www.nih.gov/news-events/news-releases/rss.xml", "source_type": "rss", "country": "us"},
    {"name": "FDA News", "url": "https://www.fda.gov/news-events/newsroom/fda-news-digest/rss.xml", "source_type": "rss", "country": "us"},
    {"name": "Mayo Clinic News", "url": "https://newsnetwork.mayoclinic.org/category/health-news/feed/", "source_type": "rss", "country": "us"},
    {"name": "Harvard Health", "url": "https://www.health.harvard.edu/rss.xml", "source_type": "rss", "country": "us"},
    {"name": "WebMD Health", "url": "https://rssfeeds.webmd.com/rss/rss.aspx?RSSSource=RSS_PUBLIC", "source_type": "rss", "country": "us"},
    {"name": "Medical News Today", "url": "https://www.medicalnewstoday.com/newsfeeds/rss/medical_news_today.xml", "source_type": "rss", "country": "us"},
    {"name": "Health.com", "url": "https://www.health.com/rss", "source_type": "rss", "country": "us"},
    {"name": "Everyday Health", "url": "https://www.everydayhealth.com/rss-feeds/", "source_type": "rss", "country": "us"},
    {"name": "NHS News", "url": "https://www.nhs.uk/news/rss.xml", "source_type": "rss", "country": "uk"},
    {"name": "BBC Health", "url": "http://feeds.bbci.co.uk/news/health/rss.xml", "source_type": "rss", "country": "uk"},
    {"name": "Reuters Health", "url": "https://www.reutersagency.com/feed/?taxonomy=health&post_type=reuters-best", "source_type": "rss", "country": "global"},
    {"name": "Science Daily Health", "url": "https://www.sciencedaily.com/rss/health_medicine.xml", "source_type": "rss", "country": "us"},
    {"name": "Lancet News", "url": "https://www.thelancet.com/rss/news.xml", "source_type": "rss", "country": "global"},
    
    # 国内权威健康媒体 (20个)
    {"name": "丁香园", "url": "https://www.dxy.cn/rss", "source_type": "rss", "country": "cn"},
    {"name": "健康报", "url": "http://www.healthnews.com.cn/rss", "source_type": "rss", "country": "cn"},
    {"name": "中国疾病预防控制中心", "url": "https://www.chinacdc.cn/rss", "source_type": "rss", "country": "cn"},
    {"name": "国家卫健委", "url": "http://www.nhc.gov.cn/rss", "source_type": "rss", "country": "cn"},
    {"name": "39健康网", "url": "https://www.39.net/rss", "source_type": "rss", "country": "cn"},
    {"name": "好大夫在线", "url": "https://www.haodf.com/rss", "source_type": "rss", "country": "cn"},
    {"name": "寻医问药", "url": "https://www.xywy.com/rss", "source_type": "rss", "country": "cn"},
    {"name": "有来医生", "url": "https://www.youlai.cn/rss", "source_type": "rss", "country": "cn"},
    {"name": "快速问医生", "url": "https://www.120ask.com/rss", "source_type": "rss", "country": "cn"},
    {"name": "新浪健康", "url": "https://health.sina.com.cn/rss", "source_type": "rss", "country": "cn"},
    {"name": "搜狐健康", "url": "https://health.sohu.com/rss", "source_type": "rss", "country": "cn"},
    {"name": "网易健康", "url": "https://health.163.com/rss", "source_type": "rss", "country": "cn"},
    {"name": "腾讯健康", "url": "https://health.qq.com/rss", "source_type": "rss", "country": "cn"},
    {"name": "人民网健康", "url": "http://health.people.com.cn/rss", "source_type": "rss", "country": "cn"},
    {"name": "新华网健康", "url": "http://www.xinhuanet.com/health/rss", "source_type": "rss", "country": "cn"},
    {"name": "央视网健康", "url": "https://health.cctv.com/rss", "source_type": "rss", "country": "cn"},
    {"name": "中国中医药报", "url": "http://www.catcm.org.cn/rss", "source_type": "rss", "country": "cn"},
    {"name": "生命时报", "url": "http://paper.people.com.cn/smsb/rss", "source_type": "rss", "country": "cn"},
    {"name": "健康时报", "url": "http://paper.people.com.cn/jksb/rss", "source_type": "rss", "country": "cn"},
    {"name": "家庭医生在线", "url": "https://www.familydoctor.com.cn/rss", "source_type": "rss", "country": "cn"},
    
    # 国际专业健康媒体 (15个)
    {"name": "Medscape", "url": "https://www.medscape.com/rss", "source_type": "rss", "country": "us"},
    {"name": "Healthline", "url": "https://www.healthline.com/rss", "source_type": "rss", "country": "us"},
    {"name": "Verywell Health", "url": "https://www.verywellhealth.com/rss", "source_type": "rss", "country": "us"},
    {"name": "Cleveland Clinic", "url": "https://health.clevelandclinic.org/feed/", "source_type": "rss", "country": "us"},
    {"name": "Johns Hopkins Health", "url": "https://www.hopkinsmedicine.org/news/media/releases/rss", "source_type": "rss", "country": "us"},
    {"name": "Kaiser Health News", "url": "https://khn.org/news/feed/", "source_type": "rss", "country": "us"},
    {"name": "Stat News", "url": "https://www.statnews.com/feed/", "source_type": "rss", "country": "us"},
    {"name": "Modern Healthcare", "url": "https://www.modernhealthcare.com/rss.xml", "source_type": "rss", "country": "us"},
    {"name": "Healthcare IT News", "url": "https://www.healthcareitnews.com/rss.xml", "source_type": "rss", "country": "us"},
    {"name": "Fierce Healthcare", "url": "https://www.fiercehealthcare.com/rss/xml", "source_type": "rss", "country": "us"},
    {"name": "MedPage Today", "url": "https://www.medpagetoday.com/rss", "source_type": "rss", "country": "us"},
    {"name": "Becker's Hospital Review", "url": "https://www.beckershospitalreview.com/rss/", "source_type": "rss", "country": "us"},
    {"name": "Nature Medicine", "url": "https://www.nature.com/nm.rss", "source_type": "rss", "country": "global"},
    {"name": "BMJ News", "url": "https://www.bmj.com/rss", "source_type": "rss", "country": "uk"},
    {"name": "New England Journal", "url": "https://www.nejm.org/rss", "source_type": "rss", "country": "us"},
]

def create_source(source_data):
    """创建单个采集源"""
    payload = {
        "name": source_data["name"],
        "url": source_data["url"],
        "source_type": source_data["source_type"],
        "config": {"country": source_data.get("country", "unknown")},
        "is_active": True,
        "collection_interval": 3600
    }
    
    try:
        response = requests.post(
            f"{API_BASE}/article-sources",
            headers={"Content-Type": "application/json"},
            json=payload,
            timeout=10
        )
        if response.status_code == 201:
            data = response.json()
            return True, data.get("data", {}).get("id")
        else:
            return False, response.text
    except Exception as e:
        return False, str(e)

def collect_from_source(source_id):
    """从指定源采集文章"""
    try:
        response = requests.post(
            f"{API_BASE}/article-sources/{source_id}/collect",
            timeout=60
        )
        if response.status_code == 200:
            data = response.json()
            return True, data.get("data", {})
        else:
            return False, response.text
    except Exception as e:
        return False, str(e)

def main():
    print("=" * 60)
    print("批量创建健康资讯采集源")
    print("=" * 60)
    
    # 创建采集源
    created_sources = []
    failed_sources = []
    
    print(f"\n开始创建 {len(HEALTH_SOURCES)} 个采集源...")
    
    for i, source in enumerate(HEALTH_SOURCES, 1):
        print(f"\n[{i}/{len(HEALTH_SOURCES)}] 创建: {source['name']}")
        success, result = create_source(source)
        
        if success:
            source_id = result
            created_sources.append({
                "id": source_id,
                "name": source["name"],
                "country": source.get("country", "unknown")
            })
            print(f"  ✓ 成功创建 (ID: {source_id})")
        else:
            failed_sources.append({
                "name": source["name"],
                "error": result
            })
            print(f"  ✗ 创建失败: {result}")
        
        # 避免请求过快
        time.sleep(0.5)
    
    # 汇总创建结果
    print("\n" + "=" * 60)
    print("采集源创建完成")
    print("=" * 60)
    print(f"成功: {len(created_sources)} 个")
    print(f"失败: {len(failed_sources)} 个")
    
    if failed_sources:
        print("\n失败的源:")
        for s in failed_sources:
            print(f"  - {s['name']}: {s['error']}")
    
    # 执行采集
    print("\n" + "=" * 60)
    print("开始批量采集文章")
    print("=" * 60)
    
    total_collected = 0
    successful_collections = 0
    failed_collections = 0
    
    for i, source in enumerate(created_sources, 1):
        print(f"\n[{i}/{len(created_sources)}] 采集: {source['name']}")
        success, result = collect_from_source(source["id"])
        
        if success:
            articles_count = result.get("articles_collected", 0)
            total_collected += articles_count
            successful_collections += 1
            print(f"  ✓ 采集成功，获得 {articles_count} 篇文章")
        else:
            failed_collections += 1
            print(f"  ✗ 采集失败: {result}")
        
        # 避免请求过快
        time.sleep(1)
    
    # 最终汇总
    print("\n" + "=" * 60)
    print("采集任务完成")
    print("=" * 60)
    print(f"采集源总数: {len(HEALTH_SOURCES)}")
    print(f"成功创建: {len(created_sources)}")
    print(f"创建失败: {len(failed_sources)}")
    print(f"采集成功: {successful_collections}")
    print(f"采集失败: {failed_collections}")
    print(f"文章总数: {total_collected}")
    print("=" * 60)

if __name__ == "__main__":
    main()
