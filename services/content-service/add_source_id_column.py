from app import app, db
from sqlalchemy import text

def add_source_id_column():
    """为articles表添加source_id列"""
    with app.app_context():
        try:
            # 检查是否是MySQL数据库
            if 'mysql' in str(db.engine.url):
                db.session.execute(text('ALTER TABLE articles ADD COLUMN source_id INTEGER REFERENCES article_sources(id)'))
                print('✓ 成功添加 source_id 列 (MySQL)')
            else:
                db.session.execute(text('ALTER TABLE articles ADD COLUMN source_id INTEGER REFERENCES article_sources(id)'))
                print('✓ 成功添加 source_id 列')
            db.session.commit()
        except Exception as e:
            error_msg = str(e).lower()
            if 'duplicate column' in error_msg or 'already exists' in error_msg:
                print('✓ source_id 列已存在')
            else:
                print(f'错误: {e}')

if __name__ == '__main__':
    add_source_id_column()
