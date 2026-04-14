#!/usr/bin/env python3
"""
为文章批量添加图片 - 修复版
"""
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), 'services/content-service'))

from app import app, db
from models import Article
import random

def add_article_images():
    """为所有文章添加图片"""
    with app.app_context():
        # 获取所有文章
        all_articles = Article.query.all()
        
        print(f"总文章数: {len(all_articles)}")
        
        # 健康相关图片URL池
        health_image_urls = [
            # 营养健康类图片
            "https://images.unsplash.com/photo-1490645935967-110e7851e394?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf37?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1493770348161-369560ae357d?w=800&h=600&fit=crop",
            
            # 运动健身类图片
            "https://images.unsplash.com/photo-1571019613454-1cbecf69b15d?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1534438357-8c74cecfb2ed?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1517836357173-d37d5f756b45?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1518611012118-6db0719ee71?w=800&h=600&fit=crop",
            
            # 心理健康类图片
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1544367567-0f2a1ab9d2c3?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1515378791036-0648a3ef77b?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1494412614283-8b36f0208c6c?w=800&h=600&fit=crop",
            
            # 疾病预防类图片
            "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1559759720-7b160472c6c0?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1584464499038-4c4a8c9d8c5b?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1559757148-5c350d0d3c9e?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
            
            # 健康科技类图片
            "https://images.unsplash.com/photo-1531297484010-80022131f5a1?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1551650975-87deedd944c3b?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1519389960489-4ba6276ff4d7?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1517430815041-8871b5eeb5c7?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-151294198019-7e1beec3e4e7?w=800&h=600&fit=crop",
            
            # 通用健康图片
            "https://images.unsplash.com/photo-1574171432232-1e9e5b7d5f5d?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1505751172876-fa92f83d27ba?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1550745295-9bd0f4de5f24?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop"
        ]
        
        # 按分类分配图片
        category_images = {
            1: health_image_urls[:5],   # 营养健康
            2: health_image_urls[5:10],  # 运动健身
            3: health_image_urls[10:15], # 心理健康
            4: health_image_urls[15:20], # 疾病预防
            5: health_image_urls[20:25]  # 健康科技
        }
        
        # 为文章添加图片
        updated_count = 0
        for article in all_articles:
            # 检查是否已有图片
            if not article.cover_image or article.cover_image == '':
                # 根据分类选择图片
                category_id = article.category_id
                if category_id in category_images:
                    available_images = category_images[category_id]
                    if available_images:
                        # 随机选择一张图片
                        image_url = random.choice(available_images)
                        article.cover_image = image_url
                        updated_count += 1
                        
                        if updated_count % 10 == 0:
                            print(f"已更新 {updated_count} 篇文章的图片...")
        
        # 提交更改
        db.session.commit()
        print(f"成功为 {updated_count} 篇文章添加了图片")
        
        # 验证结果
        articles_with_images = 0
        articles_total = 0
        for article in all_articles:
            articles_total += 1
            if article.cover_image and article.cover_image != '':
                articles_with_images += 1
        
        print(f"当前有图片的文章: {articles_with_images}/{articles_total}")
        print(f"图片覆盖率: {articles_with_images/articles_total*100:.1f}%")

def create_local_images():
    """创建本地图片目录和示例图片"""
    # 创建图片目录
    images_dir = os.path.join(os.path.dirname(__file__), 'frontend', 'public', 'images', 'articles')
    os.makedirs(images_dir, exist_ok=True)
    
    print(f"图片目录: {images_dir}")
    print("图片目录已创建，可以添加自定义图片")

if __name__ == '__main__':
    add_article_images()
    create_local_images()