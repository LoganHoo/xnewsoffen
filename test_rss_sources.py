#!/usr/bin/env python3
"""
测试RSS源可访问性和内容
"""
import feedparser
import requests
import json

def test_rss_source(url, name):
    """测试RSS源"""
    print(f"\n测试RSS源: {name}")
    print(f"URL: {url}")
    
    try:
        # 测试URL可访问性
        response = requests.head(url, timeout=10)
        print(f"HTTP状态码: {response.status_code}")
        
        if response.status_code != 200:
            print(f"❌ URL不可访问")
            return False
        
        # 解析RSS内容
        feed = feedparser.parse(url)
        print(f"RSS版本: {feed.version}")
        print(f"标题: {feed.feed.get('title', 'N/A')}")
        print(f"条目数量: {len(feed.entries)}")
        
        if len(feed.entries) == 0:
            print(f"❌ 没有找到文章条目")
            return False
        
        # 显示前3个条目
        print("\n前3个条目:")
        for i, entry in enumerate(feed.entries[:3]):
            print(f"  {i+1}. {entry.get('title', 'N/A')[:50]}...")
            print(f"     链接: {entry.get('link', 'N/A')[:80]}...")
            print(f"     发布时间: {entry.get('published', 'N/A')}")
        
        print(f"✅ RSS源正常")
        return True
        
    except Exception as e:
        print(f"❌ 错误: {str(e)}")
        return False

def main():
    """测试主要RSS源"""
    # 测试一些主要的RSS源
    test_sources = [
        {
            'name': 'WHO健康资讯',
            'url': 'https://www.who.int/rss-feeds/news/en'
        },
        {
            'name': 'CDC健康警报',
            'url': 'https://emergency.cdc.gov/rss/office'
        },
        {
            'name': 'NIH健康新闻',
            'url': 'https://newsinhealth.nih.gov/news-releases/rss.xml'
        },
        {
            'name': 'Mayo Clinic健康',
            'url': 'https://newsnetwork.mayoclinic.org/category/health/feed'
        },
        {
            'name': 'WebMD健康资讯',
            'url': 'https://www.webmd.com/rss2/health_news.xml'
        },
        {
            'name': 'HealthLine新闻',
            'url': 'https://www.healthline.com/health/rss.xml'
        }
    ]
    
    print("=== RSS源测试报告 ===")
    
    success_count = 0
    for source in test_sources:
        if test_rss_source(source['url'], source['name']):
            success_count += 1
    
    print(f"\n=== 测试总结 ===")
    print(f"成功: {success_count}/{len(test_sources)}")
    print(f"失败: {len(test_sources) - success_count}/{len(test_sources)}")

if __name__ == '__main__':
    main()