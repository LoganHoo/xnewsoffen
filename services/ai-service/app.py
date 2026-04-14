import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import logging

load_dotenv()

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

from config import Config
from services.rag_service import RAGService
from services.translation_service import TranslationService
from services.content_generation_service import ContentGenerationService
from services.tagging_service import TaggingService
from services.platform_adapter_service import PlatformAdapterService

rag_service = RAGService()
translation_service = TranslationService()
content_generation_service = ContentGenerationService()
tagging_service = TaggingService()
platform_adapter_service = PlatformAdapterService()


@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'service': 'ai-service',
        'version': '1.0.0'
    })


@app.route('/api/rag/search', methods=['POST'])
def rag_search():
    try:
        data = request.json
        query = data.get('query')
        limit = data.get('limit', 10)
        filters = data.get('filters', {})

        if not query:
            return jsonify({'error': 'Query is required'}), 400

        result = rag_service.search(query, limit, filters)
        return jsonify(result)
    except Exception as e:
        logger.error(f'RAG search error: {e}')
        return jsonify({'error': str(e)}), 500


@app.route('/api/ai/translate', methods=['POST'])
def translate():
    try:
        data = request.json
        content = data.get('content')
        source_lang = data.get('source_lang', 'zh')
        target_lang = data.get('target_lang', 'en')
        style = data.get('style', 'professional')

        if not content:
            return jsonify({'error': 'Content is required'}), 400

        result = translation_service.translate(content, source_lang, target_lang, style)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Translation error: {e}')
        return jsonify({'error': str(e)}), 500


@app.route('/api/ai/generate', methods=['POST'])
def generate_content():
    try:
        data = request.json
        prompt = data.get('prompt')
        context = data.get('context', {})
        max_tokens = data.get('max_tokens', 2000)

        if not prompt:
            return jsonify({'error': 'Prompt is required'}), 400

        result = content_generation_service.generate(prompt, context, max_tokens)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Content generation error: {e}')
        return jsonify({'error': str(e)}), 500


@app.route('/api/ai/generate-cot', methods=['POST'])
def generate_with_chain_of_thought():
    try:
        data = request.json
        topic = data.get('topic')
        audience = data.get('audience', '一般读者')
        language = data.get('language', 'zh')
        style = data.get('style', 'professional')

        if not topic:
            return jsonify({'error': 'Topic is required'}), 400

        result = content_generation_service.generate_with_chain_of_thought(
            topic, audience, language, style
        )
        return jsonify(result)
    except Exception as e:
        logger.error(f'Chain-of-Thought generation error: {e}')
        return jsonify({'error': str(e)}), 500


@app.route('/api/ai/auto-tag', methods=['POST'])
def auto_tag():
    try:
        data = request.json
        content = data.get('content')
        title = data.get('title', '')

        if not content:
            return jsonify({'error': 'Content is required'}), 400

        result = tagging_service.generate_tags(content, title)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Auto tagging error: {e}')
        return jsonify({'error': str(e)}), 500


@app.route('/api/ai/adapt-platform', methods=['POST'])
def adapt_platform():
    try:
        data = request.json
        content = data.get('content')
        platform = data.get('platform')
        format_type = data.get('format', 'json')

        if not content or not platform:
            return jsonify({'error': 'Content and platform are required'}), 400

        result = platform_adapter_service.adapt(content, platform, format_type)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Platform adaptation error: {e}')
        return jsonify({'error': str(e)}), 500


@app.route('/api/ai/rewrite', methods=['POST'])
def rewrite_article():
    try:
        data = request.json
        title = data.get('title')
        content = data.get('content')
        summary = data.get('summary', '')
        lang = data.get('lang', 'zh')

        if not title or not content:
            return jsonify({'error': 'Title and content are required'}), 400

        result = content_generation_service.rewrite_article(title, content, summary, lang)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Article rewrite error: {e}')
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    config = Config()
    port = config.AI_SERVICE_PORT
    debug = config.DEBUG
    app.run(host='0.0.0.0', port=port, debug=debug)
