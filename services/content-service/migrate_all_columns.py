from flask import Flask
from models import db
from config import Config
import sqlalchemy as sa

app = Flask(__name__)
app.config.from_object(Config)
db.init_app(app)

def migrate_all():
    with app.app_context():
        engine = db.engine
        inspector = sa.inspect(engine)
        
        # 获取现有列
        columns = inspector.get_columns('articles')
        column_names = [col['name'] for col in columns]
        
        print("现有列:", column_names)
        
        # 需要添加的所有列
        required_columns = [
            ('title_en', 'VARCHAR(200)'),
            ('title_zh', 'VARCHAR(200)'),
            ('content_en', 'TEXT'),
            ('content_zh', 'TEXT'),
            ('summary_en', 'VARCHAR(500)'),
            ('summary_zh', 'VARCHAR(500)'),
            ('category_id', 'INT'),
            ('cover_image', 'VARCHAR(255)'),
            ('author', 'VARCHAR(100)'),
            ('publish_date', 'DATETIME'),
            ('view_count', 'INT DEFAULT 0'),
            ('like_count', 'INT DEFAULT 0'),
            ('share_count', 'INT DEFAULT 0'),
            ('source_id', 'INT'),
            ('source_url', 'VARCHAR(500)'),
            ('is_collected', 'BOOLEAN DEFAULT FALSE'),
            ('collection_status', 'VARCHAR(20) DEFAULT "pending"'),
            ('keywords', 'TEXT'),
            ('description', 'TEXT'),
            ('is_ai_rewritten', 'BOOLEAN DEFAULT FALSE'),
            ('ai_rewrite_count', 'INT DEFAULT 0'),
            ('ai_rewrite_date', 'DATETIME')
        ]
        
        with engine.connect() as conn:
            for col_name, col_type in required_columns:
                if col_name not in column_names:
                    print(f"添加列: {col_name}")
                    try:
                        conn.execute(sa.text(f"ALTER TABLE articles ADD COLUMN {col_name} {col_type}"))
                    except Exception as e:
                        print(f"  错误: {e}")
                else:
                    print(f"列已存在: {col_name}")
            
            conn.commit()
        
        print("\n迁移完成!")

if __name__ == '__main__':
    migrate_all()