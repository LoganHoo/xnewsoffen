from app import app, db, Article
from sqlalchemy import text
import uuid as uuid_lib

def migrate_to_uuid():
    """将文章ID从Integer迁移到UUID"""
    with app.app_context():
        # 获取所有现有文章
        articles = Article.query.all()
        print(f"找到 {len(articles)} 篇文章需要迁移")
        
        # 为每篇文章生成UUID
        for article in articles:
            old_id = article.id
            new_id = str(uuid_lib.uuid4())
            
            # 更新文章ID
            db.session.execute(text("UPDATE articles SET id = :new_id WHERE id = :old_id"), 
                          {'new_id': new_id, 'old_id': old_id})
            
            print(f"  ✓ 文章 {old_id} -> {new_id}")
        
        db.session.commit()
        print(f"\n成功迁移 {len(articles)} 篇文章到UUID")

if __name__ == '__main__':
    migrate_to_uuid()
