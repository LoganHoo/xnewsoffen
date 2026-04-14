import requests
import logging
from typing import Optional

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

AI_TRANSLATION_API = 'http://aia.newoffen.com:11434/api/generate'


def translate_with_ai(text: str, source_lang: str, target_lang: str) -> Optional[str]:
    """
    使用AI服务进行翻译

    Args:
        text: 要翻译的文本
        source_lang: 源语言 ('zh' 或 'en')
        target_lang: 目标语言 ('zh' 或 'en')

    Returns:
        翻译后的文本，失败返回None
    """
    if not text or not text.strip():
        return text

    lang_map = {
        'zh': '中文',
        'en': 'English'
    }

    source_name = lang_map.get(source_lang, source_lang)
    target_name = lang_map.get(target_lang, target_lang)

    prompt = f"""请将以下{source_name}内容翻译成{target_name}。只返回翻译结果，不要添加任何解释：

{text}
"""

    try:
        payload = {
            'model': 'qwen2.5:14b',
            'prompt': prompt,
            'stream': False
        }

        response = requests.post(AI_TRANSLATION_API, json=payload, timeout=60)

        if response.status_code == 200:
            result = response.json()
            translated = result.get('response', '').strip()
            return translated if translated else text
        else:
            logger.error(f"翻译API返回错误: {response.status_code}")
            return None

    except Exception as e:
        logger.error(f"翻译请求失败: {e}")
        return None


def translate_article(article, target_lang: str = 'both') -> bool:
    """
    翻译文章内容

    Args:
        article: Article模型实例
        target_lang: 'zh'(翻译成中文), 'en'(翻译成英文), 'both'(双向翻译)

    Returns:
        是否成功
    """
    success = True

    try:
        if target_lang in ('en', 'both'):
            if article.title_zh and not article.title_en:
                translated = translate_with_ai(article.title_zh, 'zh', 'en')
                if translated:
                    article.title_en = translated
                    logger.info(f"标题翻译完成 (zh->en): {article.title_zh[:30]}...")
                else:
                    success = False

            if article.summary_zh and not article.summary_en:
                translated = translate_with_ai(article.summary_zh, 'zh', 'en')
                if translated:
                    article.summary_en = translated
                else:
                    success = False

            if article.content_zh and not article.content_en:
                translated = translate_with_ai(article.content_zh, 'zh', 'en')
                if translated:
                    article.content_en = translated
                    logger.info(f"内容翻译完成 (zh->en): {article.title_zh[:30]}...")
                else:
                    success = False

        if target_lang in ('zh', 'both'):
            if article.title_en and not article.title_zh:
                translated = translate_with_ai(article.title_en, 'en', 'zh')
                if translated:
                    article.title_zh = translated
                    logger.info(f"标题翻译完成 (en->zh): {article.title_en[:30]}...")
                else:
                    success = False

            if article.summary_en and not article.summary_zh:
                translated = translate_with_ai(article.summary_en, 'en', 'zh')
                if translated:
                    article.summary_zh = translated
                else:
                    success = False

            if article.content_en and not article.content_zh:
                translated = translate_with_ai(article.content_en, 'en', 'zh')
                if translated:
                    article.content_zh = translated
                    logger.info(f"内容翻译完成 (en->zh): {article.title_en[:30]}...")
                else:
                    success = False

        return success

    except Exception as e:
        logger.error(f"翻译文章时出错: {e}")
        return False


def batch_translate_pending_articles():
    """批量翻译待处理的文章"""
    from app import app, db, Article

    with app.app_context():
        logger.info("开始批量翻译任务")

        articles = Article.query.filter(
            (Article.title_en == '') | (Article.title_en.is_(None)) |
            (Article.content_en == '') | (Article.content_en.is_(None))
        ).limit(10).all()

        translated_count = 0
        for article in articles:
            if translate_article(article, 'en'):
                translated_count += 1
                logger.info(f"翻译完成: {article.title_zh[:30]}...")
            else:
                logger.warning(f"翻译失败: {article.title_zh[:30]}...")

        db.session.commit()
        logger.info(f"批量翻译完成，共翻译 {translated_count} 篇文章")
        return translated_count


if __name__ == '__main__':
    print("测试翻译服务")
    test_text = "健康饮食对保持身体健康非常重要。"
    result = translate_with_ai(test_text, 'zh', 'en')
    print(f"原文: {test_text}")
    print(f"译文: {result}")
