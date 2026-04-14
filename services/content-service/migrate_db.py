from flask import Flask
from models import db, Article
from config import Config
import sqlalchemy as sa

app = Flask(__name__)
app.config.from_object(Config)
db.init_app(app)

def migrate():
    with app.app_context():
        engine = db.engine
        inspector = sa.inspect(engine)
        
        # 获取现有列
        columns = inspector.get_columns('articles')
        column_names = [col['name'] for col in columns]
        
        print("现有列:", column_names)
        
        # 需要添加的列
        required_columns = {
            'title_en': sa.String(200),
            'title_zh': sa.String(200),
            'content_en': sa.Text,
            'content_zh': sa.Text,
            'summary_en': sa.String(500),
            'summary_zh': sa.String(500),
            'is_ai_rewritten': sa.Boolean,
            'ai_rewrite_count': sa.Integer,
            'ai_rewrite_date': sa.DateTime
        }
        
        with engine.connect() as conn:
            for col_name, col_type in required_columns.items():
                if col_name not in column_names:
                    print(f"添加列: {col_name}")
                    if col_type == sa.Boolean:
                        conn.execute(sa.text(f"ALTER TABLE articles ADD COLUMN {col_name} BOOLEAN DEFAULT FALSE"))
                    elif col_type == sa.Integer:
                        conn.execute(sa.text(f"ALTER TABLE articles ADD COLUMN {col_name} INTEGER DEFAULT 0"))
                    elif col_type == sa.DateTime:
                        conn.execute(sa.text(f"ALTER TABLE articles ADD COLUMN {col_name} DATETIME"))
                    elif col_type == sa.Text:
                        conn.execute(sa.text(f"ALTER TABLE articles ADD COLUMN {col_name} TEXT"))
                    else:
                        length = 200 if 'title' in col_name else 500
                        conn.execute(sa.text(f"ALTER TABLE articles ADD COLUMN {col_name} VARCHAR({length})"))
                else:
                    print(f"列已存在: {col_name}")
            
            conn.commit()
        
        print("\n迁移完成!")

if __name__ == '__main__':
    migrate()