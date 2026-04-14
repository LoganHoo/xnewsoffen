from flask import Flask
from models import db, Article
from config import Config
import sqlalchemy as sa

app = Flask(__name__)
app.config.from_object(Config)
db.init_app(app)

def migrate_data():
    with app.app_context():
        engine = db.engine
        
        # 从旧表读取数据
        with engine.connect() as conn:
            result = conn.execute(sa.text("SELECT id, title, content, summary FROM articles WHERE title_en IS NULL OR title_en = ''"))
            rows = result.fetchall()
            
            print(f"找到 {len(rows)} 条需要迁移的数据")
            
            for row in rows:
                article_id = row[0]
                title = row[1] or ''
                content = row[2] or ''
                summary = row[3] or ''
                
                # 更新到新列
                conn.execute(
                    sa.text("""
                        UPDATE articles 
                        SET title_zh = :title, 
                            title_en = :title,
                            content_zh = :content,
                            content_en = :content,
                            summary_zh = :summary,
                            summary_en = :summary
                        WHERE id = :id
                    """),
                    {"title": title, "content": content, "summary": summary, "id": article_id}
                )
                print(f"已迁移文章: {article_id}")
            
            conn.commit()
        
        print("\n数据迁移完成!")

if __name__ == '__main__':
    migrate_data()