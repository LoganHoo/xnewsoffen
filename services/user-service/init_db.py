from app import app
from models import db, User
from datetime import datetime

def init_db():
    with app.app_context():
        db.create_all()
        
        if User.query.count() == 0:
            users = [
                User(
                    username='admin',
                    email='admin@example.com',
                    first_name='系统',
                    last_name='管理员',
                    bio='健康资讯平台管理员',
                    preferred_language='zh',
                    is_admin=True
                ),
                User(
                    username='john_doe',
                    email='john@example.com',
                    first_name='John',
                    last_name='Doe',
                    bio='Health and fitness enthusiast',
                    preferred_language='en'
                ),
                User(
                    username='jane_smith',
                    email='jane@example.com',
                    first_name='Jane',
                    last_name='Smith',
                    bio='Nutrition expert',
                    preferred_language='en'
                ),
                User(
                    username='zhang_wei',
                    email='zhangwei@example.com',
                    first_name='张伟',
                    last_name='张',
                    bio='中医养生爱好者',
                    preferred_language='zh'
                )
            ]
            
            for user in users:
                user.set_password('password123')
                db.session.add(user)
            
            db.session.commit()
            print('Database initialized with sample users!')
        else:
            print('Users already exist, skipping initialization.')

if __name__ == '__main__':
    init_db()
