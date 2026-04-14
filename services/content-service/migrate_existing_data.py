from flask import Flask
from models import db
from config import Config
import sqlalchemy as sa

app = Flask(__name__)
app.config.from_object(Config)
db.init_app(app)

def migrate_data():
    with app.app_context():
        engine = db.engine
        
        with engine.connect() as conn:
            # 检查是否有需要迁移的数据
            result = conn.execute(sa.text("""
                SELECT id, title, content, summary, published_at 
                FROM articles 
                WHERE title_zh IS NULL OR title_zh = ''
            """))
            rows = result.fetchall()
            
            print(f"找到 {len(rows)} 条需要迁移的数据")
            
            for row in rows:
                article_id = row[0]
                title = row[1] or ''
                content = row[2] or ''
                summary = row[3] or ''
                published_at = row[4]
                
                # 更新到新列
                conn.execute(
                    sa.text("""
                        UPDATE articles 
                        SET title_zh = :title, 
                            title_en = :title,
                            content_zh = :content,
                            content_en = :content,
                            summary_zh = :summary,
                            summary_en = :summary,
                            publish_date = COALESCE(publish_date, :published_at, NOW())
                        WHERE id = :id
                    """),
                    {
                        "title": title, 
                        "content": content, 
                        "summary": summary, 
                        "id": article_id,
                        "published_at": published_at
                    }
                )
                print(f"已迁移文章: {article_id} - {title[:30]}...")
            
            conn.commit()
        
        # 验证迁移结果
        with engine.connect() as conn:
            result = conn.execute(sa.text("""
                SELECT COUNT(*) FROM articles WHERE title_zh IS NOT NULL AND title_zh != ''
            """))
            count = result.fetchone()[0]
            print(f"\n迁移完成! 共有 {count} 篇文章已迁移")

if __name__ == '__main__':
    migrate_data()