#!/usr/bin/env python3
"""
检查数据库中分类和文章数量的脚本
"""

from app import app
from models import db, Article, Category
from sqlalchemy import func

def check_data():
    with app.app_context():
        print("=== 分类和文章数量检查 ===")
        
        # 检查分类总数
        categories_count = Category.query.count()
        print(f"分类总数: {categories_count}")
        
        # 检查文章总数
        articles_count = Article.query.count()
        print(f"文章总数: {articles_count}")
        
        # 检查每个分类的文章数量
        print("\n=== 各分类文章数量 ===")
        categories = Category.query.all()
        
        for category in categories:
            article_count = Article.query.filter_by(category_id=category.id).count()
            print(f"分类 {category.id} - {category.name_zh} ({category.name_en}): {article_count} 篇文章")
        
        # 检查没有分类的文章
        uncategorized_articles = Article.query.filter_by(category_id=None).count()
        print(f"\n没有分类的文章数量: {uncategorized_articles}")
        
        # 检查有分类的文章
        categorized_articles = Article.query.filter(Article.category_id.isnot(None)).count()
        print(f"有分类的文章数量: {categorized_articles}")
        
        return {
            'categories_count': categories_count,
            'articles_count': articles_count,
            'categories_with_counts': [
                {
                    'id': c.id,
                    'name_zh': c.name_zh,
                    'name_en': c.name_en,
                    'article_count': Article.query.filter_by(category_id=c.id).count()
                } for c in categories
            ],
            'uncategorized_articles': uncategorized_articles,
            'categorized_articles': categorized_articles
        }

if __name__ == '__main__':
    check_data()