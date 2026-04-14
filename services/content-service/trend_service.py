import requests
from datetime import datetime, timedelta
import random

HEALTH_TRENDS = {
    'zh': [
        '免疫力提升', '肠道健康', '睡眠质量', '压力管理', '心理健康',
        '营养补充', '运动康复', '慢性病预防', '健康饮食', '体重管理',
        '心血管健康', '骨骼健康', '视力保护', '口腔健康', '皮肤护理',
        '中医养生', '预防接种', '健康体检', '职业病防治'
    ],
    'en': [
        'immune system boost', 'gut health', 'sleep quality', 'stress management', 'mental health',
        'nutritional supplements', 'exercise recovery', 'chronic disease prevention', 'healthy diet', 'weight management',
        'cardiovascular health', 'bone health', 'vision protection', 'oral health', 'skin care',
        'traditional chinese medicine', 'vaccination', 'health checkup', 'occupational disease prevention'
    ]
}

def get_trending_keywords(lang='zh'):
    """获取当前健康热点关键词"""
    trends = HEALTH_TRENDS.get(lang, HEALTH_TRENDS['zh'])
    return random.sample(trends, min(10, len(trends)))

def update_article_keywords(article_id, keywords, lang='zh'):
    """更新文章关键词"""
    keywords_str = ','.join(keywords) if isinstance(keywords, list) else keywords
    return {
        'article_id': article_id,
        'keywords': keywords_str,
        'updated_at': datetime.utcnow().isoformat()
    }

def get_recommended_articles(category_id=None, limit=10):
    """根据热点趋势获取推荐文章"""
    trending_keywords = get_trending_keywords('zh')
    
    recommendations = []
    for keyword in trending_keywords[:limit]:
        recommendations.append({
            'keyword': keyword,
            'priority': random.randint(1, 10),
            'category_id': category_id
        })
    
    return recommendations

if __name__ == '__main__':
    print("测试热点趋势服务")
    print("中文热点关键词:", get_trending_keywords('zh'))
    print("英文热点关键词:", get_trending_keywords('en'))
    print("推荐文章:", get_recommended_articles(1, 5))
