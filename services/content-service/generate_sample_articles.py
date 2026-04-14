import sys
sys.path.append('/Volumes/Xdata/workstation/xoffen/services/content-service')

from app import app, db, Article, Category
from datetime import datetime, timedelta
import random

ARTICLE_TEMPLATES = {
    1: {
        'name': '营养健康',
        'templates': [
            {
                'title_zh': '均衡饮食的重要性：如何搭配营养均衡的膳食',
                'title_en': 'The Importance of a Balanced Diet',
                'summary_zh': '了解如何搭配营养均衡的膳食，为身体提供所需的各类营养素，保持健康的生活方式。',
                'summary_en': 'Learn how to create a balanced diet that provides all the nutrients your body needs.',
                'content_zh': '''均衡饮食是维持健康的基础。一个均衡的饮食应该包含以下几类食物：

## 蛋白质
蛋白质是身体的重要组成部分，建议每天摄入适量的瘦肉、鱼类、蛋类和豆制品。

## 碳水化合物
选择全谷物食品，如糙米、全麦面包等，它们富含纤维和必需营养素。

## 脂肪
适量摄入健康脂肪，如橄榄油、坚果和鱼类中的omega-3脂肪酸。

## 维生素和矿物质
多吃新鲜蔬菜和水果，确保摄入足够的维生素和矿物质。

## 水分
每天保持充足的水分摄入，建议成人每天饮用1.5-2升水。

通过合理搭配这些食物，可以为身体提供全面的营养支持，维持健康的生活方式。''',
                'content_en': '''A balanced diet is the foundation of good health. A balanced diet should include the following food groups:

## Protein
Protein is an essential building block for your body. Include moderate amounts of lean meat, fish, eggs, and legumes daily.

## Carbohydrates
Choose whole grain foods like brown rice and whole wheat bread, which are rich in fiber and essential nutrients.

## Fats
Consume healthy fats in moderation, such as olive oil, nuts, and omega-3 fatty acids from fish.

## Vitamins and Minerals
Eat plenty of fresh vegetables and fruits to ensure adequate vitamin and mineral intake.

## Hydration
Maintain adequate water intake daily. Adults are recommended to drink 1.5-2 liters of water per day.

By properly combining these foods, you can provide comprehensive nutritional support for your body and maintain a healthy lifestyle.'''
            },
            {
                'title_zh': '维生素D缺乏的危害及补充方法',
                'title_en': 'Dangers of Vitamin D Deficiency and Supplementation Methods',
                'summary_zh': '维生素D缺乏可能导致多种健康问题，了解如何正确补充维生素D非常重要。',
                'summary_en': 'Vitamin D deficiency can lead to various health problems. Learn how to properly supplement vitamin D.',
                'content_zh': '''维生素D是人体必需的营养素，缺乏时可能导致多种健康问题。

## 维生素D缺乏的症状
- 骨骼疼痛
- 肌肉无力
- 疲劳
- 情绪低落
- 免疫力下降

## 补充方法
1. **阳光照射**：每天晒太阳15-20分钟
2. **食物补充**：多吃鱼类、蛋黄、奶制品
3. **补充剂**：在医生指导下服用维生素D补充剂

## 注意事项
- 不要过量补充
- 定期检测血液中维生素D水平
- 配合钙质吸收效果更好

保持适当的维生素D水平对骨骼健康和免疫系统至关重要。''',
                'content_en': '''Vitamin D is an essential nutrient for the human body. Deficiency can lead to various health problems.

## Symptoms of Vitamin D Deficiency
- Bone pain
- Muscle weakness
- Fatigue
- Low mood
- Decreased immunity

## Supplementation Methods
1. **Sunlight exposure**: Get 15-20 minutes of sun daily
2. **Food sources**: Eat more fish, egg yolks, and dairy products
3. **Supplements**: Take vitamin D supplements under medical guidance

## Precautions
- Do not over-supplement
- Regularly test blood vitamin D levels
- Better absorption when combined with calcium

Maintaining adequate vitamin D levels is crucial for bone health and the immune system.'''
            }
        ]
    },
    2: {
        'name': '运动健身',
        'templates': [
            {
                'title_zh': '科学运动：制定适合你的运动计划',
                'title_en': 'Scientific Exercise: Create Your Personalized Fitness Plan',
                'summary_zh': '根据个人体质和目标，制定科学的运动计划，提高身体素质，预防慢性疾病。',
                'summary_en': 'Create a scientific exercise plan based on your physical condition and goals.',
                'content_zh': '''制定科学的运动计划需要考虑多个因素。

## 运动类型选择
- **有氧运动**：跑步、游泳、骑车，提高心肺功能
- **力量训练**：举重、俯卧撑，增强肌肉力量
- **柔韧性训练**：瑜伽、拉伸，提高身体灵活性

## 运动频率建议
- 初学者：每周3次，每次30分钟
- 中级者：每周4-5次，每次45分钟
- 高级者：每周5-6次，每次60分钟

## 注意事项
1. 运动前充分热身
2. 循序渐进增加强度
3. 保持充足的水分摄入
4. 运动后适当拉伸放松

坚持科学运动，可以有效提高身体素质，预防慢性疾病。''',
                'content_en': '''Creating a scientific exercise plan requires considering multiple factors.

## Types of Exercise
- **Aerobic exercise**: Running, swimming, cycling to improve cardiovascular function
- **Strength training**: Weightlifting, push-ups to enhance muscle strength
- **Flexibility training**: Yoga, stretching to improve body flexibility

## Frequency Recommendations
- Beginners: 3 times per week, 30 minutes each
- Intermediate: 4-5 times per week, 45 minutes each
- Advanced: 5-6 times per week, 60 minutes each

## Precautions
1. Warm up adequately before exercise
2. Gradually increase intensity
3. Maintain adequate hydration
4. Stretch and relax after exercise

Consistent scientific exercise can effectively improve physical fitness and prevent chronic diseases.'''
            },
            {
                'title_zh': 'HIIT高强度间歇训练指南',
                'title_en': 'HIIT High-Intensity Interval Training Guide',
                'summary_zh': 'HIIT是一种高效的训练方式，短时间内可以达到很好的健身效果。',
                'summary_en': 'HIIT is an efficient training method that can achieve great fitness results in a short time.',
                'content_zh': '''HIIT（高强度间歇训练）是一种非常有效的运动方式。

## 什么是HIIT
HIIT是交替进行高强度运动和短暂休息的训练方式，通常20-30分钟就能达到很好的效果。

## 基本训练模式
1. 热身：5分钟
2. 高强度运动：30秒
3. 休息：15秒
4. 重复8-12组
5. 放松：5分钟

## 常见动作
- 波比跳
- 开合跳
- 高抬腿
- 深蹲跳

## 注意事项
- 初学者应从低强度开始
- 每周进行2-3次即可
- 注意休息和恢复
- 有心脏病史者应咨询医生

HIIT适合时间紧张但想要高效锻炼的人群。''',
                'content_en': '''HIIT (High-Intensity Interval Training) is a very effective exercise method.

## What is HIIT
HIIT alternates between high-intensity exercise and short rest periods, typically achieving great results in 20-30 minutes.

## Basic Training Pattern
1. Warm-up: 5 minutes
2. High-intensity exercise: 30 seconds
3. Rest: 15 seconds
4. Repeat 8-12 sets
5. Cool-down: 5 minutes

## Common Movements
- Burpees
- Jumping jacks
- High knees
- Jump squats

## Precautions
- Beginners should start with lower intensity
- 2-3 times per week is sufficient
- Pay attention to rest and recovery
- Those with heart conditions should consult a doctor

HIIT is suitable for people who are short on time but want efficient workouts.'''
            }
        ]
    },
    3: {
        'name': '心理健康',
        'templates': [
            {
                'title_zh': '管理压力以改善心理健康',
                'title_en': 'Managing Stress to Improve Mental Health',
                'summary_zh': '学习应对压力的有效策略，维护心理健康，提高生活质量和幸福感。',
                'summary_en': 'Learn effective strategies for managing stress and maintaining mental health.',
                'content_zh': '''压力是现代生活中不可避免的一部分，但过度的压力会影响身心健康。

## 压力的常见症状
- 头痛和肌肉紧张
- 睡眠问题
- 焦虑和烦躁
- 注意力不集中
- 食欲改变

## 压力管理策略
1. **运动**：定期运动可以释放压力
2. **冥想**：每天10-15分钟的冥想
3. **深呼吸**：4-7-8呼吸法
4. **时间管理**：合理安排工作和休息
5. **社交支持**：与朋友家人交流

## 何时寻求专业帮助
如果压力症状持续超过两周，影响日常生活，建议寻求心理咨询师的帮助。

保持良好的心理健康需要持续的努力和正确的方法。''',
                'content_en': '''Stress is an inevitable part of modern life, but excessive stress can affect physical and mental health.

## Common Symptoms of Stress
- Headaches and muscle tension
- Sleep problems
- Anxiety and irritability
- Difficulty concentrating
- Changes in appetite

## Stress Management Strategies
1. **Exercise**: Regular exercise can release stress
2. **Meditation**: 10-15 minutes of daily meditation
3. **Deep breathing**: 4-7-8 breathing technique
4. **Time management**: Balance work and rest
5. **Social support**: Talk to friends and family

## When to Seek Professional Help
If stress symptoms persist for more than two weeks and affect daily life, it is recommended to seek help from a psychologist.

Maintaining good mental health requires consistent effort and the right methods.'''
            },
            {
                'title_zh': '改善睡眠质量的实用方法',
                'title_en': 'Practical Methods to Improve Sleep Quality',
                'summary_zh': '良好的睡眠对身心健康至关重要，了解改善睡眠质量的有效方法。',
                'summary_en': 'Good sleep is essential for physical and mental health. Learn effective ways to improve sleep quality.',
                'content_zh': '''睡眠质量直接影响我们的身心健康和生活质量。

## 睡眠不足的危害
- 注意力下降
- 免疫力降低
- 情绪波动
- 记忆力减退
- 增加慢性病风险

## 改善睡眠的方法
1. **规律作息**：每天固定时间睡觉和起床
2. **睡前准备**：睡前1小时避免使用电子设备
3. **环境优化**：保持卧室安静、黑暗、凉爽
4. **饮食注意**：避免睡前摄入咖啡因和酒精
5. **放松技巧**：睡前进行深呼吸或冥想

## 睡眠时长建议
- 成人：7-9小时
- 青少年：8-10小时
- 儿童：9-11小时

良好的睡眠习惯需要时间培养，但效果显著。''',
                'content_en': '''Sleep quality directly affects our physical and mental health and quality of life.

## Dangers of Sleep Deprivation
- Decreased attention
- Lowered immunity
- Mood swings
- Memory decline
- Increased risk of chronic diseases

## Methods to Improve Sleep
1. **Regular schedule**: Go to bed and wake up at fixed times
2. **Pre-sleep routine**: Avoid electronic devices 1 hour before bed
3. **Environment optimization**: Keep bedroom quiet, dark, and cool
4. **Dietary considerations**: Avoid caffeine and alcohol before bed
5. **Relaxation techniques**: Deep breathing or meditation before sleep

## Recommended Sleep Duration
- Adults: 7-9 hours
- Teenagers: 8-10 hours
- Children: 9-11 hours

Good sleep habits take time to develop but have significant effects.'''
            }
        ]
    },
    4: {
        'name': '疾病预防',
        'templates': [
            {
                'title_zh': '预防常见疾病的实用指南',
                'title_en': 'Practical Guide to Preventing Common Diseases',
                'summary_zh': '预防胜于治疗，了解常见疾病的预防措施，保护自己和家人的健康。',
                'summary_en': 'Prevention is better than cure. Learn about preventive measures for common diseases.',
                'content_zh': '''预防疾病是维护健康的重要环节。

## 常见慢性病预防
### 心血管疾病
- 控制血压和血脂
- 健康饮食
- 规律运动
- 戒烟限酒

### 糖尿病
- 控制体重
- 减少糖分摄入
- 定期检测血糖
- 保持运动习惯

### 癌症
- 健康生活方式
- 定期体检
- 避免致癌因素
- 接种疫苗（如HPV疫苗）

## 日常预防措施
1. 勤洗手
2. 保持社交距离
3. 定期体检
4. 接种疫苗
5. 保持良好卫生习惯

预防疾病需要长期坚持健康的生活方式。''',
                'content_en': '''Preventing diseases is an important part of maintaining health.

## Prevention of Common Chronic Diseases
### Cardiovascular Disease
- Control blood pressure and lipids
- Healthy diet
- Regular exercise
- Quit smoking and limit alcohol

### Diabetes
- Control weight
- Reduce sugar intake
- Regular blood sugar testing
- Maintain exercise habits

### Cancer
- Healthy lifestyle
- Regular check-ups
- Avoid carcinogens
- Vaccination (such as HPV vaccine)

## Daily Preventive Measures
1. Wash hands frequently
2. Maintain social distancing
3. Regular health check-ups
4. Vaccination
5. Maintain good hygiene habits

Preventing diseases requires long-term adherence to a healthy lifestyle.'''
            },
            {
                'title_zh': '季节性流感的预防与应对',
                'title_en': 'Prevention and Response to Seasonal Flu',
                'summary_zh': '了解季节性流感的预防措施和应对方法，保护自己和他人。',
                'summary_en': 'Learn about preventive measures and response methods for seasonal flu.',
                'content_zh': '''季节性流感是常见的呼吸道传染病。

## 流感症状
- 发热
- 咳嗽
- 喉咙痛
- 肌肉疼痛
- 疲劳
- 头痛

## 预防措施
1. **接种疫苗**：每年接种流感疫苗
2. **个人卫生**：勤洗手，避免触摸面部
3. **环境通风**：保持室内空气流通
4. **增强免疫**：充足睡眠，均衡饮食
5. **避免接触**：远离患病人群

## 感染后应对
- 充分休息
- 多喝水
- 服用退烧药
- 必要时就医
- 居家隔离

流感高发季节要特别注意防护，保护自己和他人。''',
                'content_en': '''Seasonal flu is a common respiratory infectious disease.

## Flu Symptoms
- Fever
- Cough
- Sore throat
- Muscle pain
- Fatigue
- Headache

## Preventive Measures
1. **Vaccination**: Get flu vaccine annually
2. **Personal hygiene**: Wash hands frequently, avoid touching face
3. **Ventilation**: Keep indoor air circulating
4. **Boost immunity**: Adequate sleep, balanced diet
5. **Avoid contact**: Stay away from sick people

## Response After Infection
- Rest adequately
- Drink plenty of water
- Take fever reducers
- Seek medical attention if necessary
- Home isolation

Pay special attention to protection during flu season to protect yourself and others.'''
            }
        ]
    },
    5: {
        'name': '健康科技',
        'templates': [
            {
                'title_zh': '健康科技的最新进展',
                'title_en': 'Latest Advances in Health Technology',
                'summary_zh': '探索健康科技领域的最新创新，了解技术如何改变医疗保健。',
                'summary_en': 'Explore the latest innovations in health technology and how technology is changing healthcare.',
                'content_zh': '''健康科技正在快速发展，为医疗保健带来革命性变化。

## 主要技术进展
### 可穿戴设备
- 智能手表监测心率
- 睡眠追踪器
- 血氧监测
- 心电图功能

### 远程医疗
- 在线问诊
- 远程监控
- 电子处方
- 健康管理APP

### 人工智能
- 疾病诊断辅助
- 药物研发
- 个性化治疗方案
- 医疗影像分析

### 基因技术
- 基因检测
- 精准医疗
- 基因治疗

## 未来展望
健康科技将继续发展，为人们提供更便捷、更精准的医疗服务。''',
                'content_en': '''Health technology is developing rapidly, bringing revolutionary changes to healthcare.

## Major Technological Advances
### Wearable Devices
- Smartwatch heart rate monitoring
- Sleep trackers
- Blood oxygen monitoring
- ECG functionality

### Telemedicine
- Online consultations
- Remote monitoring
- Electronic prescriptions
- Health management apps

### Artificial Intelligence
- Disease diagnosis assistance
- Drug development
- Personalized treatment plans
- Medical imaging analysis

### Genetic Technology
- Genetic testing
- Precision medicine
- Gene therapy

## Future Outlook
Health technology will continue to develop, providing people with more convenient and precise medical services.'''
            },
            {
                'title_zh': '智能健康监测设备选购指南',
                'title_en': 'Smart Health Monitoring Device Buying Guide',
                'summary_zh': '了解如何选择适合自己的智能健康监测设备，让科技助力健康管理。',
                'summary_en': 'Learn how to choose the right smart health monitoring device for you.',
                'content_zh': '''智能健康监测设备种类繁多，选择合适的很重要。

## 主要类型
### 智能手环
- 价格实惠
- 基础健康监测
- 续航时间长
- 适合入门用户

### 智能手表
- 功能丰富
- 心电图监测
- GPS定位
- 适合运动爱好者

### 体脂秤
- 体重监测
- 体脂分析
- 多人使用
- 适合家庭使用

### 血压计
- 血压监测
- 心率检测
- 数据记录
- 适合中老年人

## 选购建议
1. 明确需求
2. 考虑预算
3. 查看评价
4. 关注数据准确性
5. 考虑生态系统兼容性

选择合适的健康设备，让科技助力您的健康管理。''',
                'content_en': '''There are many types of smart health monitoring devices, and choosing the right one is important.

## Main Types
### Smart Bands
- Affordable price
- Basic health monitoring
- Long battery life
- Suitable for beginners

### Smartwatches
- Rich features
- ECG monitoring
- GPS positioning
- Suitable for fitness enthusiasts

### Body Fat Scales
- Weight monitoring
- Body fat analysis
- Multi-user support
- Suitable for families

### Blood Pressure Monitors
- Blood pressure monitoring
- Heart rate detection
- Data recording
- Suitable for elderly people

## Buying Recommendations
1. Clarify your needs
2. Consider your budget
3. Check reviews
4. Focus on data accuracy
5. Consider ecosystem compatibility

Choose the right health device to let technology help with your health management.'''
            }
        ]
    }
}

def generate_articles():
    with app.app_context():
        print("=" * 60)
        print("开始生成文章数据...")
        print("=" * 60)
        
        categories = Category.query.all()
        print(f"\n找到 {len(categories)} 个分类")
        
        total_created = 0
        
        for category in categories:
            category_id = category.id
            template_data = ARTICLE_TEMPLATES.get(category_id)
            
            if not template_data:
                print(f"  跳过分类 {category_id}: 没有模板")
                continue
            
            existing_count = Article.query.filter_by(category_id=category_id).count()
            needed = max(0, 50 - existing_count)
            
            print(f"\n分类 {category_id} ({template_data['name']}):")
            print(f"  现有文章: {existing_count} 篇")
            print(f"  需要生成: {needed} 篇")
            
            if needed <= 0:
                print(f"  ✓ 已满足要求，跳过")
                continue
            
            templates = template_data['templates']
            created = 0
            
            for i in range(needed):
                template = templates[i % len(templates)]
                
                variation_suffix = f" (第{i // len(templates) + 1}期)" if i >= len(templates) else ""
                
                article = Article(
                    title_zh=template['title_zh'] + variation_suffix,
                    title_en=template['title_en'] + (f" - Part {i // len(templates) + 1}" if i >= len(templates) else ""),
                    content_zh=template['content_zh'],
                    content_en=template['content_en'],
                    summary_zh=template['summary_zh'],
                    summary_en=template['summary_en'],
                    category_id=category_id,
                    author='健康专家',
                    publish_date=datetime.utcnow() - timedelta(days=random.randint(1, 30)),
                    view_count=random.randint(100, 5000),
                    like_count=random.randint(10, 500),
                    share_count=random.randint(5, 200)
                )
                db.session.add(article)
                created += 1
                
                if created % 10 == 0:
                    db.session.commit()
                    print(f"  已创建 {created}/{needed} 篇...")
            
            db.session.commit()
            total_created += created
            print(f"  ✓ 完成，共创建 {created} 篇")
        
        print("\n" + "=" * 60)
        print(f"文章生成完成！共创建 {total_created} 篇文章")
        print("=" * 60)
        
        print("\n最终统计:")
        for category in categories:
            count = Article.query.filter_by(category_id=category.id).count()
            print(f"  分类 {category.id}: {count} 篇")

if __name__ == '__main__':
    generate_articles()
