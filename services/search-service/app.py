import os
import time
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import logging
from datetime import datetime, timedelta
from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.cron import CronTrigger

load_dotenv()

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

from services.search_service import SearchService
from services.recommendation_service import RecommendationService
from services.data_sync_service import DataSyncService

search_service = SearchService()
recommendation_service = RecommendationService()
sync_service = DataSyncService()


@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'service': 'search-service',
        'version': '2.0.0'
    })


@app.route('/api/search', methods=['POST'])
def search():
    try:
        data = request.json
        query = data.get('q', '')
        page = data.get('page', 1)
        per_page = data.get('per_page', 20)
        filters = data.get('filters', {})
        
        if not query:
            return jsonify({'error': 'Query is required'}), 400
        
        result = search_service.search(query, page, per_page, filters)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Search error: {e}')
        return jsonify({'error': str(e)}), 500


@app.route('/api/search/suggestions', methods=['GET'])
def get_suggestions():
    try:
        query = request.args.get('q', '')
        limit = request.args.get('limit', 5, type=int)
        
        if not query:
            return jsonify({'error': 'Query is required'}), 400
        
        result = search_service.get_suggestions(query, limit)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Suggestions error: {e}')
        return jsonify({'error': str(e)}), 500


@app.route('/api/recommendations/user/<user_id>', methods=['GET'])
def get_user_recommendations(user_id):
    try:
        limit = request.args.get('limit', 10, type=int)
        
        result = recommendation_service.get_user_recommendations(user_id, limit)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Recommendation error: {e}')
        return jsonify({'error': str(e)}), 500


@app.route('/api/recommendations/trending', methods=['GET'])
def get_trending():
    try:
        limit = request.args.get('limit', 10, type=int)
        category = request.args.get('category')
        
        result = recommendation_service.get_trending_articles(limit, category)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Trending error: {e}')
        return jsonify({'error': str(e)}), 500


@app.route('/api/index/article', methods=['POST'])
def index_article():
    try:
        data = request.json
        article = data.get('article')
        
        if not article:
            return jsonify({'error': 'Article data is required'}), 400
        
        result = search_service.index_article(article)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Index article error: {e}')
        return jsonify({'error': str(e)}), 500


@app.route('/api/index/batch', methods=['POST'])
def index_batch():
    try:
        data = request.json
        articles = data.get('articles', [])
        
        if not articles:
            return jsonify({'error': 'Articles data is required'}), 400
        
        result = search_service.index_batch(articles)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Index batch error: {e}')
        return jsonify({'error': str(e)}), 500


@app.route('/api/sync/full', methods=['POST'])
def full_sync():
    """全量同步：同步所有文章到 Typesense"""
    try:
        batch_size = request.json.get('batch_size', 100) if request.json else 100
        result = sync_service.full_sync(batch_size)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Full sync error: {e}')
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/sync/incremental', methods=['POST'])
def incremental_sync():
    """增量同步：同步最近 N 小时内更新的文章"""
    try:
        hours = request.json.get('hours', 1) if request.json else 1
        result = sync_service.incremental_sync(hours)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Incremental sync error: {e}')
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/sync/article/<int:article_id>', methods=['POST'])
def sync_single_article(article_id):
    """同步单篇文章"""
    try:
        result = sync_service.sync_single_article(article_id)
        return jsonify(result)
    except Exception as e:
        logger.error(f'Sync article error: {e}')
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/sync/status', methods=['GET'])
def get_sync_status():
    """获取同步状态"""
    try:
        result = sync_service.get_sync_status()
        return jsonify(result)
    except Exception as e:
        logger.error(f'Get sync status error: {e}')
        return jsonify({'success': False, 'error': str(e)}), 500


def scheduled_incremental_sync():
    """定时增量同步任务（每小时执行）"""
    logger.info("Starting scheduled incremental sync...")
    result = sync_service.incremental_sync(hours=1)
    logger.info(f"Scheduled sync result: {result}")


scheduler = BackgroundScheduler()

scheduler.add_job(
    func=scheduled_incremental_sync,
    trigger=CronTrigger(minute=0),
    id='incremental_sync',
    name='Incremental sync every hour',
    replace_existing=True,
    misfire_grace_time=3600
)

scheduler.start()
logger.info("Scheduler started: Incremental sync scheduled every hour")


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.getenv('SEARCH_SERVICE_PORT', 5003)), debug=True)
