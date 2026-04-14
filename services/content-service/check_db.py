from app import app, db, Article

with app.app_context():
    print(f'分类1文章数: {Article.query.filter_by(category_id=1).count()}')
    print(f'总文章数: {Article.query.count()}')
    print('\n各分类文章数:')
    for cat_id in range(1, 6):
        count = Article.query.filter_by(category_id=cat_id).count()
        print(f'分类{cat_id}: {count}篇')