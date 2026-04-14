from app import app, db, ArticleSource, CollectionTask, Category
from datetime import datetime, timedelta

def init_article_sources():
    """初始化文章来源和采集任务"""
    with app.app_context():
        # 删除旧数据
        print("清理旧数据...")
        CollectionTask.query.delete()
        ArticleSource.query.delete()
        db.session.commit()
        print("  ✓ 已清理旧数据")
        
        # 定义健康资讯来源
        sources = [
            {
                'name': '健康报',
                'url': 'http://www.healthnews.com.cn',
                'source_type': 'rss',
                'config': '''{
                    "feed_url": "http://www.healthnews.com.cn/rss.xml",
                    "category_mapping": {
                        "营养": 1,
                        "运动": 2,
                        "心理": 3,
                        "疾病": 4,
                        "科技": 5
                    }
                }''',
                'collection_interval': 3600  # 1小时
            },
            {
                'name': '丁香园',
                'url': 'https://www.dxy.cn',
                'source_type': 'api',
                'config': '''{
                    "api_endpoint": "https://www.dxy.cn/api/articles",
                    "category_mapping": {
                        "nutrition": 1,
                        "fitness": 2,
                        "mental": 3,
                        "disease": 4,
                        "tech": 5
                    }
                }''',
                'collection_interval': 1800  # 30分钟
            },
            {
                'name': '39健康网',
                'url': 'https://www.39.net',
                'source_type': 'rss',
                'config': '''{
                    "feed_url": "https://www.39.net/rss.xml",
                    "category_mapping": {
                        "food": 1,
                        "sports": 2,
                        "psychology": 3,
                        "disease": 4,
                        "healthtech": 5
                    }
                }''',
                'collection_interval': 7200  # 2小时
            },
            {
                'name': '新浪健康',
                'url': 'https://health.sina.cn',
                'source_type': 'rss',
                'config': '''{
                    "feed_url": "https://health.sina.cn/rss.xml",
                    "category_mapping": {
                        "nutrition": 1,
                        "fitness": 2,
                        "mental": 3,
                        "disease": 4,
                        "tech": 5
                    }
                }''',
                'collection_interval': 3600  # 1小时
            },
            {
                'name': '搜狐健康',
                'url': 'https://health.sohu.com',
                'source_type': 'rss',
                'config': '''{
                    "feed_url": "https://health.sohu.com/rss.xml",
                    "category_mapping": {
                        "nutrition": 1,
                        "fitness": 2,
                        "mental": 3,
                        "disease": 4,
                        "tech": 5
                    }
                }''',
                'collection_interval': 3600  # 1小时
            }
        ]
        
        print("\n开始创建文章来源...")
        created_sources = []
        for source_data in sources:
            source = ArticleSource(
                name=source_data['name'],
                url=source_data['url'],
                source_type=source_data['source_type'],
                config=source_data['config'],
                collection_interval=source_data['collection_interval'],
                is_active=True,
                created_at=datetime.utcnow()
            )
            db.session.add(source)
            created_sources.append(source)
            print(f"  ✓ 创建来源: {source_data['name']}")
        
        db.session.commit()
        print(f"\n成功创建 {len(created_sources)} 个文章来源")
        
        # 重新查询以获取ID
        sources_from_db = ArticleSource.query.all()
        
        # 创建采集任务
        print("\n开始创建采集任务...")
        tasks = []
        for source in sources_from_db:
            task = CollectionTask(
                source_id=source.id,
                status='pending',
                created_at=datetime.utcnow()
            )
            db.session.add(task)
            tasks.append(task)
            print(f"  ✓ 为 {source.name} 创建采集任务")
        
        db.session.commit()
        print(f"\n成功创建 {len(tasks)} 个采集任务")
        
        # 验证数据
        print("\n验证数据...")
        source_count = ArticleSource.query.count()
        task_count = CollectionTask.query.count()
        print(f"  文章来源: {source_count} 个")
        print(f"  采集任务: {task_count} 个")
        
        print("\n" + "="*60)
        print("初始化完成!")
        print("="*60)

if __name__ == '__main__':
    init_article_sources()
