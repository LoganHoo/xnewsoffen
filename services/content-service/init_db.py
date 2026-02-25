from app import app, db
from models import Article, Category
from datetime import datetime

def init_db():
    with app.app_context():
        db.create_all()
        
        health_category = Category(
            name_en='Health',
            name_zh='健康',
            slug='health'
        )
        db.session.add(health_category)
        
        nutrition_category = Category(
            name_en='Nutrition',
            name_zh='营养',
            slug='nutrition'
        )
        db.session.add(nutrition_category)
        
        fitness_category = Category(
            name_en='Fitness',
            name_zh='健身',
            slug='fitness'
        )
        db.session.add(fitness_category)
        
        db.session.commit()
        
        article1 = Article(
            title_en='10 Tips for a Healthy Lifestyle',
            title_zh='健康生活的10个技巧',
            content_en='Here are 10 tips for maintaining a healthy lifestyle...',
            content_zh='这里有10个保持健康生活的技巧...',
            summary_en='Simple tips to improve your health',
            summary_zh='改善健康的简单技巧',
            category_id=health_category.id,
            author='Dr. Smith',
            publish_date=datetime.utcnow()
        )
        db.session.add(article1)
        
        article2 = Article(
            title_en='The Benefits of Balanced Nutrition',
            title_zh='均衡营养的好处',
            content_en='A balanced diet is essential for good health...',
            content_zh='均衡饮食对健康至关重要...',
            summary_en='Learn about balanced nutrition',
            summary_zh='了解均衡营养',
            category_id=nutrition_category.id,
            author='Dr. Lee',
            publish_date=datetime.utcnow()
        )
        db.session.add(article2)
        
        db.session.commit()
        print('Database initialized with sample data!')

if __name__ == '__main__':
    init_db()
