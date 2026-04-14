from app import app, db, Article, ArticleSource
from datetime import datetime

def update_article_sources():
    """为现有文章添加采集源和出处"""
    with app.app_context():
        # 获取所有文章来源
        sources = ArticleSource.query.all()
        print(f"共有 {len(sources)} 个文章来源")
        
        # 获取所有文章
        articles = Article.query.all()
        print(f"共有 {len(articles)} 篇文章需要更新")
        
        # 为每篇文章分配采集源和出处
        updated_count = 0
        for i, article in enumerate(articles):
            # 循环分配来源
            source = sources[i % len(sources)]
            
            # 更新文章的采集源和出处
            article.source_id = source.id
            article.source_url = f"{source.url}/article/{article.id}"
            article.is_collected = True
            article.collection_status = 'completed'
            
            updated_count += 1
            print(f"  ✓ 文章 {article.id}: {article.title_zh[:30]}... -> 来源: {source.name}")
        
        # 提交更改
        db.session.commit()
        print(f"\n成功更新 {updated_count} 篇文章")
        
        # 验证更新
        print("\n验证更新结果:")
        articles_with_source = Article.query.filter(Article.source_id.isnot(None)).count()
        print(f"  有采集源的文章: {articles_with_source} 篇")

if __name__ == '__main__':
    update_article_sources()
