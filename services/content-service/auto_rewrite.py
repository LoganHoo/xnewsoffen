#!/usr/bin/env python3
"""
自动AI重写文章脚本

功能：
1. 自动选择未重写或需要重写的文章
2. 使用AI进行文章重写优化
3. 记录重写标识（前端不显示）
4. 支持定时任务执行

使用方法：
    python auto_rewrite.py              # 执行一次重写任务
    python auto_rewrite.py --daemon     # 作为守护进程运行
    python auto_rewrite.py --limit 5    # 限制处理文章数量
"""

import sys
import argparse
import logging
import time
from datetime import datetime, timedelta

sys.path.append('/Volumes/Xdata/workstation/xoffen/services/content-service')

from app import app, db, Article
from scheduler import rewrite_article_with_ai

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.StreamHandler(),
        logging.FileHandler('/Volumes/Xdata/workstation/xoffen/logs/auto_rewrite.log', encoding='utf-8')
    ]
)
logger = logging.getLogger(__name__)


def get_pending_articles(limit=10):
    """
    获取待重写的文章

    优先级：
    1. 从未重写的采集文章
    2. 重写次数少于3次的文章
    3. 最近7天发布的文章优先
    """
    with app.app_context():
        articles = Article.query.filter(
            (Article.is_ai_rewritten == False) |
            (Article.ai_rewrite_count < 3)
        ).filter(
            Article.publish_date >= datetime.utcnow() - timedelta(days=30)
        ).order_by(
            Article.ai_rewrite_count.asc(),
            Article.publish_date.desc()
        ).limit(limit).all()

        return articles


def auto_rewrite_articles(limit=10, force=False):
    """
    自动重写文章

    Args:
        limit: 最多处理文章数
        force: 是否强制重写已重写的文章

    Returns:
        dict: 处理结果统计
    """
    with app.app_context():
        logger.info(f"[{datetime.utcnow()}] 开始自动AI重写任务")

        if force:
            articles = Article.query.filter(
                Article.publish_date >= datetime.utcnow() - timedelta(days=30)
            ).filter(
                db.func.length(Article.content_zh) >= 1500
            ).order_by(
                Article.publish_date.desc()
            ).limit(limit).all()
        else:
            articles = get_pending_articles(limit)

        if not articles:
            logger.info("没有需要重写的文章")
            return {
                'success': True,
                'processed': 0,
                'successful': 0,
                'failed': 0
            }

        logger.info(f"找到 {len(articles)} 篇待重写文章")

        stats = {
            'processed': 0,
            'successful': 0,
            'failed': 0,
            'skipped': 0
        }

        for article in articles:
            try:
                logger.info(f"处理文章 [{article.id}]: {article.title_zh[:40]}...")

                if len(article.content_zh) < 1500:
                    logger.warning(f"文章内容少于1500字，跳过: {article.title_zh[:40]}... (当前字数: {len(article.content_zh)})")
                    stats['skipped'] += 1
                    continue

                success = rewrite_article_with_ai(article, 'zh')

                if success:
                    article.is_ai_rewritten = True
                    article.ai_rewrite_count = (article.ai_rewrite_count or 0) + 1
                    article.ai_rewrite_date = datetime.utcnow()
                    db.session.commit()

                    logger.info(f"✓ 重写成功 [{article.id}]: {article.title_zh[:40]}... "
                              f"(第{article.ai_rewrite_count}次)")
                    stats['successful'] += 1
                else:
                    logger.error(f"✗ 重写失败 [{article.id}]: {article.title_zh[:40]}...")
                    stats['failed'] += 1

                stats['processed'] += 1

                time.sleep(2)

            except Exception as e:
                logger.error(f"处理文章时出错 [{article.id}]: {e}")
                stats['failed'] += 1
                continue

        logger.info(f"[{datetime.utcnow()}] 自动AI重写任务完成")
        logger.info(f"统计: 处理 {stats['processed']} 篇, "
                   f"成功 {stats['successful']} 篇, "
                   f"失败 {stats['failed']} 篇, "
                   f"跳过 {stats['skipped']} 篇")

        return {
            'success': True,
            'processed': stats['processed'],
            'successful': stats['successful'],
            'failed': stats['failed'],
            'skipped': stats['skipped']
        }


def run_daemon(interval_minutes=60):
    """
    作为守护进程运行，定时执行重写任务

    Args:
        interval_minutes: 执行间隔（分钟）
    """
    logger.info(f"启动自动重写守护进程，间隔: {interval_minutes}分钟")

    while True:
        try:
            auto_rewrite_articles(limit=5)
            logger.info(f"等待 {interval_minutes} 分钟后执行下一次任务...")
            time.sleep(interval_minutes * 60)
        except KeyboardInterrupt:
            logger.info("收到中断信号，停止守护进程")
            break
        except Exception as e:
            logger.error(f"守护进程出错: {e}")
            time.sleep(60)


def main():
    parser = argparse.ArgumentParser(
        description='自动AI重写文章脚本',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
示例:
    python auto_rewrite.py                    # 执行一次重写任务
    python auto_rewrite.py --limit 5          # 最多处理5篇文章
    python auto_rewrite.py --force            # 强制重写所有文章
    python auto_rewrite.py --daemon           # 作为守护进程运行
    python auto_rewrite.py --interval 30      # 每30分钟执行一次
        """
    )

    parser.add_argument(
        '--limit',
        type=int,
        default=10,
        help='最多处理的文章数量 (默认: 10)'
    )

    parser.add_argument(
        '--force',
        action='store_true',
        help='强制重写所有文章，包括已重写的'
    )

    parser.add_argument(
        '--daemon',
        action='store_true',
        help='作为守护进程运行'
    )

    parser.add_argument(
        '--interval',
        type=int,
        default=60,
        help='守护进程执行间隔（分钟）(默认: 60)'
    )

    args = parser.parse_args()

    import os
    log_dir = '/Volumes/Xdata/workstation/xoffen/logs'
    if not os.path.exists(log_dir):
        os.makedirs(log_dir)

    if args.daemon:
        run_daemon(args.interval)
    else:
        result = auto_rewrite_articles(limit=args.limit, force=args.force)
        print(f"\n处理结果:")
        print(f"  处理: {result['processed']} 篇")
        print(f"  成功: {result['successful']} 篇")
        print(f"  失败: {result['failed']} 篇")
        if 'skipped' in result:
            print(f"  跳过: {result['skipped']} 篇")


if __name__ == '__main__':
    main()
