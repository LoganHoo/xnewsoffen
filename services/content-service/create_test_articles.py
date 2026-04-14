from models import Article
from config import Config
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from datetime import datetime
import uuid

engine = create_engine(Config.SQLALCHEMY_DATABASE_URI)
Session = sessionmaker(bind=engine)
session = Session()

test_articles = [
    {
        'id': str(uuid.uuid4()),
        'title_zh': '管理压力以改善心理健康',
        'title_en': 'Managing Stress to Improve Mental Health',
        'content_zh': '''压力是生活的正常部分，但过度压力会对心理和身体健康产生负面影响。在现代社会，我们每天都面临着各种各样的压力源，从工作截止日期到人际关系问题，再到经济担忧。长期处于高压状态会导致焦虑、抑郁、失眠等心理健康问题，甚至会影响身体的免疫系统和心血管健康。

管理压力的方法有很多，其中最有效的包括：

1. **冥想和深呼吸**：每天花10-15分钟进行冥想或深呼吸练习，可以帮助平静心灵，降低压力激素水平。研究表明，定期冥想可以显著减少焦虑和抑郁症状。

2. **定期运动**：体育活动是释放压力的天然方式。无论是散步、跑步、游泳还是瑜伽，运动都能促进内啡肽的释放，提升情绪，同时增强身体的抗压能力。

3. **健康饮食**：均衡的饮食对于维持心理健康至关重要。避免过多的咖啡因和糖分，增加富含omega-3脂肪酸的食物，如三文鱼、核桃等，这些都有助于稳定情绪。

4. **充足睡眠**：睡眠不足会加剧压力反应，形成恶性循环。成年人应该保证每晚7-9小时的高质量睡眠，建立规律的睡眠习惯。

5. **社交支持**：与朋友和家人保持联系，分享感受，寻求支持。研究表明，强大的社会支持网络可以帮助人们更好地应对压力。

通过综合运用这些方法，我们可以更好地管理压力，改善心理健康，提高生活质量。记住，管理压力是一个持续的过程，需要耐心和坚持。每个人的情况不同，找到适合自己的压力管理方法是关键。''',
        'content_en': '''Stress is a normal part of life, but excessive stress can have negative effects on mental and physical health. In modern society, we face various stressors every day, from work deadlines to relationship issues to financial worries. Being in a high-pressure state for a long time can lead to mental health problems such as anxiety, depression, and insomnia, and can even affect the body's immune system and cardiovascular health.

There are many ways to manage stress, and the most effective ones include:

1. **Meditation and Deep Breathing**: Spending 10-15 minutes a day on meditation or deep breathing exercises can help calm the mind and lower stress hormone levels. Studies have shown that regular meditation can significantly reduce symptoms of anxiety and depression.

2. **Regular Exercise**: Physical activity is a natural way to release stress. Whether it's walking, running, swimming, or yoga, exercise promotes the release of endorphins, elevates mood, and strengthens the body's ability to handle stress.

3. **Healthy Diet**: A balanced diet is crucial for maintaining mental health. Avoid excessive caffeine and sugar, and increase foods rich in omega-3 fatty acids, such as salmon and walnuts, which help stabilize mood.

4. **Adequate Sleep**: Sleep deprivation can exacerbate stress responses, creating a vicious cycle. Adults should ensure 7-9 hours of high-quality sleep each night and establish regular sleep habits.

5. **Social Support**: Stay connected with friends and family, share feelings, and seek support. Research shows that a strong social support network can help people cope with stress better.

By combining these methods, we can better manage stress, improve mental health, and enhance quality of life. Remember, managing stress is an ongoing process that requires patience and persistence. Everyone's situation is different, and finding the stress management methods that work for you is key.''',
        'summary_zh': '压力是生活的正常部分，但过度压力会对心理和身体健康产生负面影响。通过冥想、深呼吸和定期运动等技术学习管理压力，可以帮助改善整体健康。',
        'summary_en': 'Stress is a normal part of life, but excessive stress can negatively affect mental and physical health. Learning to manage stress through techniques such as meditation, deep breathing, and regular exercise can help improve overall health.',
        'publish_date': datetime.now(),
        'is_ai_rewritten': False,
        'ai_rewrite_count': 0
    },
    {
        'id': str(uuid.uuid4()),
        'title_zh': '预防常见疾病',
        'title_en': 'Preventing Common Diseases',
        'content_zh': '''对于许多常见疾病，预防胜于治疗。通过采取一些简单的生活方式改变，我们可以显著降低患多种常见疾病的风险，提高整体健康水平。

1. **心血管疾病**：定期运动、健康饮食、控制血压和胆固醇水平、避免吸烟和过度饮酒。

2. **糖尿病**：保持健康体重、定期运动、均衡饮食、控制碳水化合物摄入、定期监测血糖水平。

3. **癌症**：避免吸烟和二手烟、限制酒精摄入、保持健康体重、定期运动、均衡饮食、增加水果和蔬菜摄入、防晒、定期进行癌症筛查。

4. **呼吸系统疾病**：避免吸烟和暴露在二手烟环境、保持室内空气清洁、避免过敏原和污染物、接种流感和肺炎疫苗。

5. **骨质疏松**：摄入足够的钙和维生素D、定期负重运动、避免吸烟和过度饮酒、定期进行骨密度检查。

除了这些特定的预防措施，定期进行全面的健康检查也是预防疾病的重要手段。通过定期体检，医生可以及早发现潜在的健康问题，采取相应的干预措施，从而防止疾病的发展和恶化。

记住，预防疾病需要长期坚持健康的生活方式。从小事做起，逐步改变不良习惯，你会发现自己的健康状况会得到显著改善。每一个健康的选择，无论多小，都对预防疾病、提高生活质量有着积极的影响。''',
        'content_en': '''For many common diseases, prevention is better than cure. By making some simple lifestyle changes, we can significantly reduce the risk of many common diseases and improve overall health.

1. **Cardiovascular Disease**: Regular exercise, healthy diet, control blood pressure and cholesterol levels, avoid smoking and excessive alcohol consumption.

2. **Diabetes**: Maintain a healthy weight, regular exercise, balanced diet, control carbohydrate intake, monitor blood sugar levels regularly.

3. **Cancer**: Avoid smoking and secondhand smoke, limit alcohol intake, maintain a healthy weight, regular exercise, balanced diet, increase fruit and vegetable intake, sun protection, regular cancer screenings.

4. **Respiratory Diseases**: Avoid smoking and exposure to secondhand smoke, keep indoor air clean, avoid allergens and pollutants, get flu and pneumonia vaccines.

5. **Osteoporosis**: Get enough calcium and vitamin D, regular weight-bearing exercise, avoid smoking and excessive alcohol consumption, regular bone density checks.

In addition to these specific preventive measures, regular comprehensive health check-ups are also an important means of preventing diseases. Through regular check-ups, doctors can detect potential health problems early and take appropriate interventions to prevent the development and deterioration of diseases.

Remember, preventing diseases requires long-term adherence to a healthy lifestyle. Start with small things, gradually change bad habits, and you will find your health improving significantly. Every healthy choice, no matter how small, has a positive impact on preventing diseases and improving quality of life.''',
        'summary_zh': '对于许多常见疾病，预防胜于治疗。简单的生活方式改变，如定期运动、健康饮食、充足睡眠和定期检查，可以帮助预防许多常见健康状况。',
        'summary_en': 'For many common diseases, prevention is better than cure. Simple lifestyle changes, such as regular exercise, healthy diet, adequate sleep, and regular check-ups, can help prevent many common health conditions.',
        'publish_date': datetime.now(),
        'is_ai_rewritten': False,
        'ai_rewrite_count': 0
    }
]

try:
    for article_data in test_articles:
        article = Article(**article_data)
        session.add(article)
        print(f"添加文章: {article_data['title_zh']}")
    
    session.commit()
    print(f"\n成功创建 {len(test_articles)} 篇测试文章!")
    
    # 验证
    articles = session.query(Article).all()
    print(f"数据库中共有 {len(articles)} 篇文章")
    
finally:
    session.close()