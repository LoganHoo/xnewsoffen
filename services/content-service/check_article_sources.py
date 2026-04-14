from app import app, db, Article, ArticleSource

def check_article_sources():
    """检查文章的采集源和出处"""
    with app.app_context():
        articles = Article.query.all()
        print(f"共有 {len(articles)} 篇文章")
        
        has_source = 0
        has_no_source = 0
        
        for article in articles[:10]:  # 只显示前10篇
            if article.source_id and article.source_url:
                has_source += 1
                source = ArticleSource.query.get(article.source_id)
                source_name = source.name if source else "未知"
                print(f"  ✓ 文章 {article.id}: {article.title_zh[:30]}... - 来源: {source_name}, 出处: {article.source_url[:50]}...")
            else:
                has_no_source += 1
                print(f"  ✗ 文章 {article.id}: {article.title_zh[:30]}... - 无采集源或出处")
        
        print(f"\n统计:")
        print(f"  有采集源和出处: {has_source} 篇")
        print(f"  无采集源或出处: {has_no_source} 篇")
        
        # 检查Article模型是否有source_id字段
        print(f"\nArticle模型字段:")
        for column in Article.__table__.columns:
            print(f"  - {column.name}: {column.type}")

if __name__ == '__main__':
    check_article_sources()
