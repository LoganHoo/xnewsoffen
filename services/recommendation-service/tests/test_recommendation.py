import pytest
import os

os.environ['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
os.environ['TESTING'] = 'True'

from app import app, db
from models import Article
from datetime import datetime, timedelta

@pytest.fixture
def client():
    app.config['TESTING'] = True
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
    
    with app.test_client() as client:
        with app.app_context():
            db.create_all()
            yield client
            db.drop_all()

def test_health_check(client):
    response = client.get('/api/v1/health')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True

def test_trending_recommendations_empty(client):
    response = client.get('/api/v1/recommendations/trending')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True
    assert data['data']['type'] == 'trending'
    assert data['data']['count'] == 0

def test_trending_recommendations_with_results(client):
    with app.app_context():
        for i in range(5):
            article = Article(
                title_en=f'Test Article {i}',
                title_zh=f'测试文章 {i}',
                content_en='Test content',
                content_zh='测试内容',
                summary_en='Test summary',
                summary_zh='测试摘要',
                view_count=10 - i,
                publish_date=datetime.utcnow()
            )
            db.session.add(article)
        db.session.commit()
    
    response = client.get('/api/v1/recommendations/trending')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True
    assert data['data']['type'] == 'trending'
    assert data['data']['count'] == 5

def test_trending_recommendations_with_limit(client):
    with app.app_context():
        for i in range(10):
            article = Article(
                title_en=f'Test Article {i}',
                title_zh=f'测试文章 {i}',
                content_en='Test content',
                content_zh='测试内容',
                summary_en='Test summary',
                summary_zh='测试摘要',
                view_count=100 - i,
                publish_date=datetime.utcnow()
            )
            db.session.add(article)
        db.session.commit()
    
    response = client.get('/api/v1/recommendations/trending?limit=5')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True
    assert len(data['data']['articles']) == 5

def test_latest_recommendations_empty(client):
    response = client.get('/api/v1/recommendations/latest')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True
    assert data['data']['type'] == 'latest'
    assert data['data']['count'] == 0

def test_latest_recommendations_with_results(client):
    with app.app_context():
        for i in range(5):
            article = Article(
                title_en=f'Test Article {i}',
                title_zh=f'测试文章 {i}',
                content_en='Test content',
                content_zh='测试内容',
                summary_en='Test summary',
                summary_zh='测试摘要',
                publish_date=datetime.utcnow() - timedelta(days=i)
            )
            db.session.add(article)
        db.session.commit()
    
    response = client.get('/api/v1/recommendations/latest')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True
    assert data['data']['type'] == 'latest'
    assert data['data']['count'] == 5

def test_latest_recommendations_with_limit(client):
    with app.app_context():
        for i in range(10):
            article = Article(
                title_en=f'Test Article {i}',
                title_zh=f'测试文章 {i}',
                content_en='Test content',
                content_zh='测试内容',
                summary_en='Test summary',
                summary_zh='测试摘要',
                publish_date=datetime.utcnow() - timedelta(hours=i)
            )
            db.session.add(article)
        db.session.commit()
    
    response = client.get('/api/v1/recommendations/latest?limit=3')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True
    assert len(data['data']['articles']) == 3

def test_trending_recommendations_ordered_by_views(client):
    with app.app_context():
        article1 = Article(
            title_en='Low Views',
            title_zh='低浏览量',
            content_en='Content',
            content_zh='内容',
            view_count=10,
            publish_date=datetime.utcnow()
        )
        article2 = Article(
            title_en='High Views',
            title_zh='高浏览量',
            content_en='Content',
            content_zh='内容',
            view_count=100,
            publish_date=datetime.utcnow()
        )
        db.session.add(article1)
        db.session.add(article2)
        db.session.commit()
    
    response = client.get('/api/v1/recommendations/trending')
    assert response.status_code == 200
    data = response.get_json()
    articles = data['data']['articles']
    assert articles[0]['viewCount'] >= articles[1]['viewCount']
