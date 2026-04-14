from app import app, db, ArticleSource, CollectionTask, Category

with app.app_context():
    print("=" * 60)
    print("检查 article_sources 表")
    print("=" * 60)
    sources = ArticleSource.query.all()
    print(f"共有 {len(sources)} 个文章来源")
    for source in sources:
        print(f"  - ID: {source.id}, 名称: {source.name}, URL: {source.url}, 类型: {source.source_type}, 活跃: {source.is_active}")
    
    print("\n" + "=" * 60)
    print("检查 collection_tasks 表")
    print("=" * 60)
    tasks = CollectionTask.query.all()
    print(f"共有 {len(tasks)} 个采集任务")
    for task in tasks:
        print(f"  - ID: {task.id}, 来源ID: {task.source_id}, 状态: {task.status}, 文章数: {task.articles_collected}")
    
    print("\n" + "=" * 60)
    print("检查 categories 表")
    print("=" * 60)
    categories = Category.query.all()
    print(f"共有 {len(categories)} 个分类")
    for cat in categories:
        print(f"  - ID: {cat.id}, 中文: {cat.name_zh}, 英文: {cat.name_en}")
