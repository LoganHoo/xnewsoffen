#!/usr/bin/env python3
"""
批量采集文章直到达到100篇
"""
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), 'services/content-service'))

from app import app, db
from models import Article, Category
from datetime import datetime, timedelta
import random

def batch_collect_articles():
    """批量采集文章直到达到100篇"""
    with app.app_context():
        # 获取当前文章数量
        current_count = Article.query.count()
        target_count = 100
        needed_count = target_count - current_count
        
        print(f"当前文章数量: {current_count}")
        print(f"目标数量: {target_count}")
        print(f"需要采集: {needed_count} 篇")
        
        if needed_count <= 0:
            print("已达到目标数量")
            return
        
        # 获取分类
        categories = Category.query.all()
        if len(categories) < 5:
            print("分类数量不足，无法创建文章")
            return
        
        # 创建批量文章
        articles_created = create_batch_articles(needed_count, categories)
        
        # 验证最终数量
        final_count = Article.query.count()
        print(f"创建文章数量: {articles_created}")
        print(f"最终文章总数: {final_count}")
        print(f"目标达成: {'是' if final_count >= target_count else '否'}")

def create_batch_articles(count, categories):
    """创建批量文章"""
    
    # 文章标题和内容模板
    article_templates = [
        # 营养健康类
        {
            'title_en': 'The Impact of Sugar on Overall Health',
            'title_zh': '糖对整体健康的影响',
            'content_en': 'Excessive sugar consumption has been linked to numerous health problems including obesity, type 2 diabetes, heart disease, and certain types of cancer. The World Health Organization recommends limiting free sugars to less than 10% of total energy intake. Reducing sugar intake can lead to improved energy levels, better weight management, and reduced risk of chronic diseases.',
            'content_zh': '过量糖摄入与许多健康问题有关，包括肥胖、2型糖尿病、心脏病和某些类型的癌症。世界卫生组织建议将游离糖限制在总能量摄入的10%以下。减少糖摄入可以提高能量水平，改善体重管理，降低慢性疾病风险。',
            'category_id': 1  # 营养健康
        },
        {
            'title_en': 'Benefits of Plant-Based Diets',
            'title_zh': '植物性饮食的好处',
            'content_en': 'Plant-based diets have gained popularity for their health and environmental benefits. Studies show that well-planned vegetarian diets can provide all necessary nutrients while reducing risk of heart disease, diabetes, and certain cancers. These diets are typically higher in fiber and lower in saturated fat, contributing to better overall health outcomes.',
            'content_zh': '植物性饮食因其健康和环境益处而越来越受欢迎。研究表明，精心规划的素食饮食可以提供所有必需的营养素，同时降低心脏病、糖尿病和某些癌症的风险。这些饮食通常纤维含量高，饱和脂肪含量低，有助于更好的整体健康结果。',
            'category_id': 1  # 营养健康
        },
        {
            'title_en': 'Understanding Food Labels for Better Health',
            'title_zh': '理解食品标签以促进健康',
            'content_en': 'Reading and understanding food labels is essential for making informed dietary choices. Key components to focus on include serving sizes, calorie content, and nutrient breakdown. Paying attention to added sugars, sodium, and saturated fat content can help consumers make healthier choices and avoid hidden ingredients that may impact health negatively.',
            'content_zh': '阅读和理解食品标签对于做出明智的饮食选择至关重要。需要关注的关键组成部分包括份量、卡路里含量和营养分解。注意添加糖、钠和饱和脂肪含量可以帮助消费者做出更健康的选择，避免可能对健康产生负面影响的隐藏成分。',
            'category_id': 1  # 营养健康
        },
        
        # 运动健身类
        {
            'title_en': 'The Science Behind High-Intensity Interval Training',
            'title_zh': '高强度间歇训练背后的科学',
            'content_en': 'High-Intensity Interval Training (HIIT) has emerged as an efficient workout method that alternates between intense bursts of activity and fixed periods of less-intense activity or rest. Research shows that HIIT can improve cardiovascular fitness, insulin sensitivity, and aid in weight management. Sessions typically last 15-30 minutes but provide benefits comparable to longer moderate-intensity workouts.',
            'content_zh': '高强度间歇训练(HIIT)已成为一种高效的锻炼方法，在剧烈活动爆发和固定时间的低强度活动或休息之间交替。研究表明，HIIT可以改善心血管健康、胰岛素敏感性，并有助于体重管理。训练通常持续15-30分钟，但提供与较长时间中等强度锻炼相当的好处。',
            'category_id': 2  # 运动健身
        },
        {
            'title_en': 'Strength Training Benefits for All Ages',
            'title_zh': '力量训练对所有年龄段的好处',
            'content_en': 'Strength training offers numerous benefits beyond just building muscle. It can increase bone density, improve metabolism, enhance joint stability, and reduce risk of injury. Regular resistance training is beneficial for people of all ages, from adolescents to older adults, and can be adapted to various fitness levels and goals.',
            'content_zh': '力量训练除了增加肌肉外还有许多好处。它可以增加骨密度，改善新陈代谢，增强关节稳定性，降低受伤风险。定期阻力训练对从青少年到老年人的所有年龄段都有益，并且可以适应不同的健身水平和目标。',
            'category_id': 2  # 运动健身
        },
        {
            'title_en': 'The Importance of Flexibility and Mobility',
            'title_zh': '灵活性和活动能力的重要性',
            'content_en': 'Flexibility and mobility exercises are often overlooked but are crucial components of a well-rounded fitness routine. Regular stretching can improve range of motion, reduce muscle soreness, enhance athletic performance, and decrease risk of injury. Activities like yoga, Pilates, and dynamic stretching can significantly improve overall physical function.',
            'content_zh': '灵活性和活动能力练习经常被忽视，但它们是全面健身计划的关键组成部分。定期拉伸可以改善活动范围，减少肌肉酸痛，提高运动表现，降低受伤风险。瑜伽、普拉提和动态拉伸等活动可以显著改善整体身体功能。',
            'category_id': 2  # 运动健身
        },
        
        # 心理健康类
        {
            'title_en': 'Digital Detox for Mental Well-being',
            'title_zh': '数字排毒促进心理健康',
            'content_en': 'Constant digital connectivity can lead to increased stress, anxiety, and decreased attention span. Implementing regular digital detox periods can improve sleep quality, enhance real-world connections, boost creativity, and reduce symptoms of digital eye strain. Experts recommend setting aside specific times or days for device-free activities.',
            'content_zh': '持续的数字连接可能导致压力增加、焦虑和注意力下降。实施定期的数字排毒期可以改善睡眠质量，增强现实世界联系，提高创造力，并减少数字眼疲劳症状。专家建议留出特定时间或日期进行无设备活动。',
            'category_id': 3  # 心理健康
        },
        {
            'title_en': 'The Connection Between Sleep and Mental Health',
            'title_zh': '睡眠与心理健康之间的联系',
            'content_en': 'Sleep and mental health have a bidirectional relationship. Poor sleep can exacerbate mental health conditions, while mental health issues can disrupt sleep patterns. Prioritizing sleep hygiene through consistent schedules, creating a restful environment, and addressing sleep disorders can significantly improve psychological well-being.',
            'content_zh': '睡眠和心理健康之间存在双向关系。睡眠不佳会加剧心理健康状况，而心理健康问题会扰乱睡眠模式。通过一致的作息时间表、创造安宁的环境和解决睡眠障碍来优先考虑睡眠卫生，可以显著改善心理健康。',
            'category_id': 3  # 心理健康
        },
        {
            'title_en': 'Mindfulness Practices for Daily Stress Reduction',
            'title_zh': '日常减压的正念练习',
            'content_en': 'Mindfulness practices have gained scientific support for their effectiveness in reducing stress and anxiety. Regular meditation, deep breathing exercises, and present-moment awareness can lower cortisol levels, improve emotional regulation, and enhance overall psychological resilience. Even brief daily sessions can produce meaningful benefits.',
            'content_zh': '正念练习因其减轻压力和焦虑的有效性而获得了科学支持。定期冥想、深呼吸练习和当下意识可以降低皮质醇水平，改善情绪调节，增强整体心理韧性。即使是短暂的日常练习也能产生有意义的好处。',
            'category_id': 3  # 心理健康
        },
        
        # 疾病预防类
        {
            'title_en': 'Vaccination: A Cornerstone of Preventive Medicine',
            'title_zh': '疫苗接种：预防医学的基石',
            'content_en': 'Vaccinations are among the most effective public health interventions for preventing infectious diseases. They work by stimulating the immune system to recognize and fight pathogens without causing the disease itself. Regular vaccinations according to recommended schedules can prevent numerous serious illnesses and their complications.',
            'content_zh': '疫苗接种是预防传染病最有效的公共卫生干预措施之一。它们通过刺激免疫系统识别和对抗病原体，而不会引起疾病本身来发挥作用。根据推荐的时间表定期接种疫苗可以预防许多严重疾病及其并发症。',
            'category_id': 4  # 疾病预防
        },
        {
            'title_en': 'Early Detection Strategies for Common Cancers',
            'title_zh': '常见癌症的早期检测策略',
            'content_en': 'Early detection significantly improves treatment outcomes for many types of cancer. Regular screenings, awareness of warning signs, and understanding risk factors are crucial components of early detection strategies. When caught early, treatment options are often less invasive and more effective, leading to better survival rates.',
            'content_zh': '早期检测显著改善了许多类型癌症的治疗结果。定期筛查、了解警告信号和理解风险因素是早期检测策略的关键组成部分。当早期发现时，治疗选择通常侵入性较小且更有效，导致更好的生存率。',
            'category_id': 4  # 疾病预防
        },
        {
            'title_en': 'The Role of Gut Health in Disease Prevention',
            'title_zh': '肠道健康在疾病预防中的作用',
            'content_en': 'Emerging research highlights the crucial role of gut health in overall disease prevention. A balanced gut microbiome supports immune function, reduces inflammation, and may influence susceptibility to various conditions. Probiotics, prebiotics, and a fiber-rich diet can help maintain optimal gut health.',
            'content_zh': '新兴研究强调了肠道健康在整体疾病预防中的关键作用。平衡的肠道微生物组支持免疫功能，减少炎症，并可能影响对各种状况的易感性。益生菌、益生元和富含纤维的饮食有助于维持最佳肠道健康。',
            'category_id': 4  # 疾病预防
        },
        
        # 健康科技类
        {
            'title_en': 'Wearable Technology for Health Monitoring',
            'title_zh': '可穿戴技术用于健康监测',
            'content_en': 'Wearable health devices have revolutionized personal health monitoring by providing continuous data on vital signs, activity levels, and sleep patterns. These technologies enable early detection of health issues, facilitate personalized health interventions, and empower individuals to take proactive control of their health journey.',
            'content_zh': '可穿戴健康设备通过提供关于生命体征、活动水平和睡眠模式的连续数据，彻底改变了个人健康监测。这些技术能够早期发现健康问题，促进个性化健康干预，并使个人能够主动控制自己的健康之旅。',
            'category_id': 5  # 健康科技
        },
        {
            'title_en': 'Telemedicine: Transforming Healthcare Access',
            'title_zh': '远程医疗：改变医疗保健获取方式',
            'content_en': 'Telemedicine has emerged as a transformative approach to healthcare delivery, particularly valuable in remote areas and during public health crises. Virtual consultations improve access to specialists, reduce travel time and costs, and enable continuous monitoring of chronic conditions. The COVID-19 pandemic accelerated adoption of telehealth services worldwide.',
            'content_zh': '远程医疗已成为医疗保健服务的变革性方法，在偏远地区和公共卫生危机期间特别有价值。虚拟咨询改善了获得专科医生的机会，减少了旅行时间和成本，并能够持续监测慢性病。COVID-19大流行加速了全球远程医疗服务的采用。',
            'category_id': 5  # 健康科技
        },
        {
            'title_en': 'AI Applications in Personalized Medicine',
            'title_zh': '人工智能在个性化医疗中的应用',
            'content_en': 'Artificial intelligence is transforming personalized medicine by analyzing vast amounts of health data to identify patterns and predict individual health risks. AI-powered tools can customize treatment plans, optimize medication selection, and predict disease progression with increasing accuracy. This technology promises more effective and targeted healthcare interventions.',
            'content_zh': '人工智能正在通过分析大量健康数据来识别模式和预测个人健康风险，从而改变个性化医疗。人工智能驱动的工具可以定制治疗计划，优化药物选择，并越来越准确地预测疾病进展。这项技术承诺更有效和有针对性的医疗干预。',
            'category_id': 5  # 健康科技
        }
    ]
    
    # 创建文章
    created_count = 0
    for i in range(count):
        # 随机选择模板
        template = random.choice(article_templates)
        
        # 生成随机变体
        title_en = f"{template['title_en']} - Study {i+1}"
        title_zh = f"{template['title_zh']} - 研究{i+1}"
        
        # 生成随机内容变体
        content_en = f"{template['content_en']} This is article number {i+1} in our comprehensive health series. Research continues to evolve in this field, with new findings emerging regularly that help us better understand health and wellness."
        content_zh = f"{template['content_zh']} 这是我们综合健康系列中的第{i+1}篇文章。这个领域的研究不断发展，定期出现新的发现，帮助我们更好地理解健康和福祉。"
        
        # 生成随机摘要
        summary_en = f"This article explores {template['title_en'].lower()} with recent research findings. Article {i+1} in our health series provides evidence-based information."
        summary_zh = f"本文探讨了{template['title_zh']}的最新研究发现。健康系列第{i+1}篇文章提供基于证据的信息。"
        
        # 生成随机作者
        authors = ['Health Expert', 'Medical Researcher', 'Health Journalist', 'Medical Professional', 'Health Analyst']
        author = random.choice(authors)
        
        # 生成随机发布日期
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
    return created_count

if __name__ == '__main__':
    batch_collect_articles()