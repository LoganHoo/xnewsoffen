import sys
sys.path.append('/Volumes/Xdata/workstation/xoffen/services/content-service')

from datetime import datetime, timedelta
import requests
import random
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

AI_REWRITE_API = 'http://aia.newoffen.com:11434/api/generate'


def rewrite_article_with_ai(article, lang='zh'):
    """使用AI重写文章内容"""
    try:
        content = article.content_zh if lang == 'zh' else article.content_en
        title = article.title_zh if lang == 'zh' else article.title_en
        summary = article.summary_zh if lang == 'zh' else article.summary_en

        if not content or len(content) < 100:
            logger.warning(f"文章内容太短，跳过重写: {title[:30]}...")
            return False

        prompt = f"""请重写以下健康资讯文章，使其更加专业、易读且符合SEO优化要求。

原标题: {title}
原摘要: {summary}
原内容: {content}

请按以下JSON格式返回结果：
{{
    "rewritten_title": "重写后的标题",
    "rewritten_summary": "重写后的摘要",
    "rewritten_content": "重写后的完整内容"
}}

要求：
1. 标题要吸引人，包含关键词
2. 摘要简洁明了，概括核心内容（100-150字）
3. 内容结构清晰，段落分明
4. 保持原文的核心信息不变
5. 使用专业但易懂的语言
6. **重要：重写后的完整内容必须达到1000字以上**
7. 详细阐述每个要点，提供具体的例子和数据
8. 增加背景知识和相关建议
"""

        payload = {
            'model': 'llama3.2:3b',
            'prompt': prompt,
            'stream': False
        }

        logger.info(f"开始重写: {title[:30]}...")
        response = requests.post(AI_REWRITE_API, json=payload, timeout=180)

        if response.status_code == 200:
            result = response.json()
            response_text = result.get('response', '')

            try:
                import json
                rewrite_data = json.loads(response_text)

                rewritten_content = rewrite_data.get('rewritten_content', '')
                
                if not rewritten_content:
                    rewritten_content = response_text

                if len(rewritten_content) < 1000:
                    logger.warning(f"重写内容长度不足1000字({len(rewritten_content)}字)，跳过保存: {title[:30]}...")
                    return False

                if lang == 'zh':
                    article.content_zh = rewritten_content
                    article.title_zh = rewrite_data.get('rewritten_title', title)
                    article.summary_zh = rewrite_data.get('rewritten_summary', summary)
                else:
                    article.content_en = rewritten_content
                    article.title_en = rewrite_data.get('rewritten_title', title)
                    article.summary_en = rewrite_data.get('rewritten_summary', summary)

                article.updated_at = datetime.utcnow()
                article.is_ai_rewritten = True
                article.ai_rewrite_count = (article.ai_rewrite_count or 0) + 1
                article.ai_rewrite_date = datetime.utcnow()
                logger.info(f"重写成功: {title[:30]}... (第{article.ai_rewrite_count}次, {len(rewritten_content)}字)")
                return True
            except json.JSONDecodeError as e:
                logger.error(f"解析重写结果失败: {e}")
                return False
        else:
            logger.error(f"AI重写失败: {response.status_code}")
            return False

    except Exception as e:
        logger.error(f"AI重写错误: {e}")
        return False


def daily_rewrite_task():
    """每日AI重写任务 - 支持断点续传和间隔处理"""
    from app import app, db, Article
    import time

    with app.app_context():
        logger.info(f"[{datetime.utcnow()}] 开始每日AI重写任务")

        today = datetime.utcnow().date()
        
        articles = Article.query.filter(
            Article.publish_date >= datetime.utcnow() - timedelta(days=30)
        ).order_by(Article.view_count.desc()).limit(20).all()

        total_articles = len(articles)
        rewritten_count = 0
        skipped_count = 0
        failed_count = 0
        
        logger.info(f"  找到 {total_articles} 篇待处理文章")

        for index, article in enumerate(articles, 1):
            try:
                if article.ai_rewrite_date and article.ai_rewrite_date.date() == today:
                    logger.info(f"  [{index}/{total_articles}] 跳过今日已重写: {article.title_zh[:30] if article.title_zh else 'N/A'}...")
                    skipped_count += 1
                    continue

                logger.info(f"  [{index}/{total_articles}] 开始重写: {article.title_zh[:30] if article.title_zh else 'N/A'}...")
                
                success = rewrite_article_with_ai(article, 'zh')
                
                if success:
                    db.session.commit()
                    rewritten_count += 1
                    logger.info(f"  ✓ 重写成功: {article.title_zh[:30] if article.title_zh else 'N/A'}... (累计: {rewritten_count}篇)")
                else:
                    failed_count += 1
                    logger.warning(f"  ✗ 重写失败: {article.title_zh[:30] if article.title_zh else 'N/A'}...")

                if index < total_articles:
                    delay_seconds = random.randint(30, 60)
                    logger.info(f"  等待 {delay_seconds} 秒后处理下一篇...")
                    time.sleep(delay_seconds)
                    
            except Exception as e:
                logger.error(f"  [{index}/{total_articles}] 处理文章时出错: {e}")
                db.session.rollback()
                failed_count += 1
                continue

        logger.info(f"[{datetime.utcnow()}] 每日AI重写任务完成")
        logger.info(f"  总计: {total_articles} 篇, 成功: {rewritten_count} 篇, 跳过: {skipped_count} 篇, 失败: {failed_count} 篇")


def update_trending_keywords():
    """更新热点关键词"""
    from app import app, db, Article
    from trend_service import get_trending_keywords

    with app.app_context():
        logger.info(f"[{datetime.utcnow()}] 更新热点关键词")

        articles = Article.query.filter(
            Article.publish_date >= datetime.utcnow() - timedelta(days=7)
        ).all()

        updated_count = 0
        for article in articles:
            keywords = get_trending_keywords('zh')
            article.keywords = ','.join(keywords[:5])
            updated_count += 1

        db.session.commit()
        logger.info(f"[{datetime.utcnow()}] 热点关键词更新完成，共更新 {updated_count} 篇文章")


if __name__ == '__main__':
    print("测试定时任务")
    daily_rewrite_task()
    update_trending_keywords()
