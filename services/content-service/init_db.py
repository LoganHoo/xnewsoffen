from app import app
from models import db, Article, Category
from datetime import datetime, timedelta

def init_database():
    with app.app_context():
        print("Creating tables...")
        db.create_all()
        
        print("Checking existing data...")
        if Category.query.count() > 0:
            print("Database already has data. Skipping initialization.")
            return
        
        print("Adding categories...")
        categories = [
            Category(name_en='Nutrition', name_zh='营养', slug='nutrition'),
            Category(name_en='Fitness', name_zh='健身', slug='fitness'),
            Category(name_en='Mental Health', name_zh='心理健康', slug='mental-health'),
            Category(name_en='Wellness', name_zh='养生', slug='wellness'),
            Category(name_en='Medical News', name_zh='医疗新闻', slug='medical-news'),
        ]
        
        for category in categories:
            db.session.add(category)
        
        db.session.commit()
        
        print("Adding articles...")
        articles = [
            Article(
                title_en='The Benefits of a Mediterranean Diet',
                title_zh='地中海饮食的好处',
                summary_en='Discover how the Mediterranean diet can improve your heart health and overall well-being.',
                summary_zh='了解地中海饮食如何改善您的心脏健康和整体福祉。',
                content_en='<p>The Mediterranean diet is inspired by the traditional eating habits of people living around the Mediterranean Sea. It emphasizes plant-based foods, whole grains, legumes, and healthy fats like olive oil.</p><p>Studies have shown that following this diet can reduce the risk of heart disease, stroke, and certain types of cancer. It may also help with weight management and improve cognitive function.</p>',
                content_zh='<p>地中海饮食的灵感来自地中海沿岸人们的传统饮食习惯。它强调植物性食物、全谷物、豆类和健康脂肪，如橄榄油。</p><p>研究表明，遵循这种饮食可以降低心脏病、中风和某些类型癌症的风险。它还可能有助于体重管理和改善认知功能。</p>',
                cover_image='https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=400&fit=crop',
                author='Dr. Sarah Johnson',
                category_id=1,
                publish_date=datetime.now() - timedelta(days=1),
                view_count=1234
            ),
            Article(
                title_en='10 Exercises You Can Do at Home',
                title_zh='10个可以在家做的运动',
                summary_en='Stay fit without going to the gym with these simple home exercises.',
                summary_zh='通过这些简单的家庭运动，无需去健身房也能保持健康。',
                content_en='<p>You don\'t need expensive equipment or a gym membership to stay in shape. Here are 10 exercises you can do in the comfort of your own home:</p><ol><li>Push-ups</li><li>Squats</li><li>Lunges</li><li>Plank</li><li>Jumping Jacks</li><li>Burpees</li><li>Mountain Climbers</li><li>Crunches</li><li>Glute Bridges</li><li>High Knees</li></ol>',
                content_zh='<p>你不需要昂贵的设备或健身房会员资格就能保持身材。这里有10个你可以在舒适的家中进行的运动：</p><ol><li>俯卧撑</li><li>深蹲</li><li>箭步蹲</li><li>平板支撑</li><li>开合跳</li><li>波比跳</li><li>登山者</li><li>卷腹</li><li>臀桥</li><li>高抬腿</li></ol>',
                cover_image='https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop',
                author='Mike Chen',
                category_id=2,
                publish_date=datetime.now() - timedelta(days=2),
                view_count=856
            ),
            Article(
                title_en='Managing Stress in the Modern World',
                title_zh='现代世界的压力管理',
                summary_en='Practical tips for reducing stress and improving your mental health.',
                summary_zh='减轻压力和改善心理健康的实用技巧。',
                content_en='<p>In today\'s fast-paced world, stress has become a common issue for many people. Chronic stress can have negative effects on both your physical and mental health.</p><p>Fortunately, there are many effective strategies for managing stress. These include regular exercise, mindfulness meditation, adequate sleep, and maintaining social connections.</p>',
                content_zh='<p>在当今快节奏的世界中，压力已成为许多人的普遍问题。慢性压力会对您的身心健康产生负面影响。</p><p>幸运的是，有许多有效的压力管理策略。这些包括定期锻炼、正念冥想、充足睡眠和保持社交联系。</p>',
                cover_image='https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=400&fit=crop',
                author='Dr. Emily Williams',
                category_id=3,
                publish_date=datetime.now() - timedelta(days=3),
                view_count=2103
            ),
            Article(
                title_en='The Importance of Quality Sleep',
                title_zh='优质睡眠的重要性',
                summary_en='Learn why sleep is crucial for your health and how to improve your sleep quality.',
                summary_zh='了解为什么睡眠对您的健康至关重要，以及如何提高睡眠质量。',
                content_en='<p>Sleep is one of the most important aspects of health, yet it\'s often overlooked. During sleep, your body repairs cells, restores energy, and consolidates memories.</p><p>Adults should aim for 7-9 hours of quality sleep per night. To improve sleep quality, establish a consistent sleep schedule, create a relaxing bedtime routine, and ensure your sleep environment is comfortable and dark.',
                content_zh='<p>睡眠是健康最重要的方面之一，但却经常被忽视。在睡眠期间，您的身体会修复细胞、恢复能量并巩固记忆。</p><p>成年人每晚应该争取7-9小时的优质睡眠。为了提高睡眠质量，建立一致的睡眠时间表，创建放松的睡前程序，并确保您的睡眠环境舒适且黑暗。</p>',
                cover_image='https://images.unsplash.com/photo-1541781774459-bb2af2f84280?w=800&h=400&fit=crop',
                author='Dr. James Wilson',
                category_id=4,
                publish_date=datetime.now() - timedelta(days=4),
                view_count=1567
            ),
            Article(
                title_en='Latest Breakthrough in Cancer Research',
                title_zh='癌症研究的最新突破',
                summary_en='Exciting new developments in cancer treatment and prevention.',
                summary_zh='癌症治疗和预防方面令人兴奋的新进展。',
                content_en='<p>Researchers around the world are making significant progress in the fight against cancer. New immunotherapy treatments are showing remarkable results in treating various types of cancer.</p><p>Early detection remains one of the most effective strategies for improving cancer outcomes. Regular screenings and awareness of potential symptoms can save lives.',
                content_zh='<p>世界各地的研究人员在抗癌斗争中取得了重大进展。新的免疫疗法在治疗各种类型的癌症方面显示出显著的效果。</p><p>早期发现仍然是改善癌症结果的最有效策略之一。定期筛查和对潜在症状的认识可以挽救生命。</p>',
                cover_image='https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=400&fit=crop',
                author='Dr. Lisa Martinez',
                category_id=5,
                publish_date=datetime.now() - timedelta(days=5),
                view_count=3421
            ),
        ]
        
        for article in articles:
            db.session.add(article)
        
        db.session.commit()
        
        print("Database initialization complete!")
        print(f"Added {len(categories)} categories and {len(articles)} articles.")

if __name__ == '__main__':
    init_database()
