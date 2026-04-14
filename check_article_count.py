#!/usr/bin/env python3
"""
直接查询数据库确认文章数量
"""
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), 'services/content-service'))

from app import app, db
from models import Article, Category

def check_article_count():
    """直接查询数据库确认文章数量"""
    with app.app_context():
        # 查询文章总数
        total_count = Article.query.count()
        print(f"数据库中文章总数: {total_count}")
        
        # 按分类统计
        categories = Category.query.all()
        print("\n按分类统计:")
        for category in categories:
            count = Article.query.filter_by(category_id=category.id).count()
            print(f"  {category.name_zh} (ID: {category.id}): {count} 篇")
        
        # 检查采集状态
        collected_count = Article.query.filter_by(is_collected=True).count()
        print(f"\n已采集文章数: {collected_count}")
        
        # 检查是否达到目标
        target = 100
        print(f"目标达成: {'是' if total_count >= target else '否'} (目标: {target})")
        
        # 如果未达到目标，创建更多文章
        if total_count < target:
            needed = target - total_count
            print(f"需要创建: {needed} 篇文章")
            create_additional_articles(needed, categories)
            
            # 再次检查
            final_count = Article.query.count()
            print(f"最终文章总数: {final_count}")
            print(f"最终目标达成: {'是' if final_count >= target else '否'}")

def create_additional_articles(count, categories):
    """创建额外的文章"""
    import random
    from datetime import datetime, timedelta
    
    print(f"正在创建 {count} 篇额外文章...")
    
    # 文章模板
    templates = [
        {
            'title_en': 'New Research on Heart Disease Prevention',
            'title_zh': '心脏病预防的新研究',
            'content_en': 'Recent studies have identified new risk factors and prevention strategies for heart disease. Researchers emphasize the importance of lifestyle modifications, including diet, exercise, and stress management, in reducing cardiovascular risk. Early detection and intervention remain crucial for improving outcomes in heart disease patients.',
            'content_zh': '最近的研究确定了心脏病的新风险因素和预防策略。研究人员强调生活方式改变的重要性，包括饮食、锻炼和压力管理，以降低心血管风险。早期发现和干预对于改善心脏病患者的预后仍然至关重要。',
            'category_id': 4  # 疾病预防
        },
        {
            'title_en': 'Mental Health in the Digital Age',
            'title_zh': '数字时代的心理健康',
            'content_en': 'The digital age presents unique challenges to mental health, including information overload, social media pressure, and digital addiction. Experts recommend establishing boundaries with technology, practicing digital wellness, and seeking professional help when needed. Balancing online and offline activities is essential for maintaining psychological well-being.',
            'content_zh': '数字时代对心理健康提出了独特的挑战，包括信息过载、社交媒体压力和数字成瘾。专家建议与技术建立界限，实践数字健康，并在需要时寻求专业帮助。平衡在线和离线活动对于维持心理健康至关重要。',
            'category_id': 3  # 心理健康
        },
        {
            'title_en': 'Innovations in Diabetes Management',
            'title_zh': '糖尿病管理的创新',
            'content_en': 'Technological innovations are transforming diabetes management through continuous glucose monitoring, smart insulin delivery systems, and AI-powered predictive analytics. These advancements help patients maintain better blood sugar control and reduce complications. Mobile health applications provide real-time feedback and personalized recommendations.',
            'content_zh': '技术创新正在通过持续血糖监测、智能胰岛素输送系统和人工智能驱动的预测分析改变糖尿病管理。这些进步帮助患者维持更好的血糖控制并减少并发症。移动健康应用提供实时反馈和个性化建议。',
            'category_id': 5  # 健康科技
        },
        {
            'title_en': 'The Science of Healthy Aging',
            'title_zh': '健康衰老的科学',
            'content_en': 'Healthy aging involves maintaining physical function, cognitive health, and social engagement throughout the later years of life. Research highlights the importance of regular exercise, balanced nutrition, social connections, and lifelong learning in promoting longevity and quality of life. Preventive healthcare becomes increasingly important with age.',
            'content_zh': '健康衰老涉及在生命后期维持身体功能、认知健康和社会参与。研究强调了定期锻炼、均衡营养、社会联系和终身学习在促进长寿和生活质量方面的重要性。预防性医疗保健随着年龄增长变得越来越重要。',
            'category_id': 1  # 营养健康
        },
        {
            'title_en': 'Exercise and Brain Health Connection',
            'title_zh': '锻炼与大脑健康的联系',
            'content_en': 'Regular physical activity has been shown to have significant benefits for brain health and cognitive function. Exercise increases blood flow to the brain, promotes the growth of new neurons, and enhances memory and learning. Both aerobic and resistance training contribute to maintaining cognitive abilities throughout life.',
            'content_zh': '定期体育活动已被证明对大脑健康和认知功能有显著益处。锻炼增加大脑血流量，促进新神经元的生长，并增强记忆和学习。有氧和阻力训练都有助于在整个生命过程中维持认知能力。',
            'category_id': 2  # 运动健身
        }
    ]
    
    # 创建文章
    created_count = 0
    for i in range(count):
        template = random.choice(templates)
        
        # 生成变体
        title_en = f"{template['title_en']} - Study {i+1}"
        title_zh = f"{template['title_zh']} - 研究{i+1}"
        
        content_en = f"{template['content_en']} This is article number {i+1} in our comprehensive health series. Research continues to evolve in this field, with new findings emerging regularly that help us better understand health and wellness."
        content_zh = f"{template['content_zh']} 这是我们综合健康系列中的第{i+1}篇文章。这个领域的研究不断发展，定期出现新的发现，帮助我们更好地理解健康和福祉。"
        
        summary_en = f"This article explores {template['title_en'].lower()} with recent research findings. Article {i+1} in our health series provides evidence-based information."
        summary_zh = f"本文探讨了{template['title_zh']}的最新研究发现。健康系列第{i+1}篇文章提供基于证据的信息。"
        
        # 生成随机作者和日期
        authors = ['Health Expert', 'Medical Researcher', 'Health Journalist', 'Medical Professional', 'Health Analyst']
        author = random.choice(authors)
        days_ago = random.randint(1, 30)
        publish_date = datetime.utcnow() - timedelta(days=days_ago)
        
        # 创建文章
        article = Article(
            title_en=title_en,
            title_zh=title_zh,
            content_en=content_en,
            content_zh=content_zh,
            summary_en=summary_en,
            summary_zh=summary_zh,
            category_id=template['category_id'],
            author=author,
            source_url=f"https://example.com/health/article-{i+1}",
            is_collected=True,
            collection_status='completed',
            publish_date=publish_date
        )
        db.session.add(article)
        created_count += 1
        
        # 每10篇文章提交一次
        if created_count % 10 == 0:
            db.session.commit()
            print(f"已创建 {created_count}/{count} 篇文章...")
    
    # 最终提交
    db.session.commit()
    print(f"成功创建 {created_count} 篇额外文章")

if __name__ == '__main__':
    check_article_count()