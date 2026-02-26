import pytest
import os

os.environ['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
os.environ['TESTING'] = 'True'

from app import app, db
from models import Article
from datetime import datetime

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

def test_search_missing_query(client):
    response = client.get('/api/v1/search')
    assert response.status_code == 400
    data = response.get_json()
    assert data['success'] is False
    assert data['error']['code'] == 'MISSING_QUERY'

def test_search_no_results(client):
    response = client.get('/api/v1/search?q=nonexistent')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True
    assert data['data']['query'] == 'nonexistent'
    assert data['data']['count'] == 0

def test_search_with_results(client):
    with app.app_context():
        article1 = Article(
            title_en='Healthy Living Tips',
            title_zh='健康生活技巧',
            content_en='Content about healthy living',
            content_zh='关于健康生活的内容',
            summary_en='Health tips',
            summary_zh='健康小贴士',
            publish_date=datetime.utcnow()
        )
        article2 = Article(
            title_en='Nutrition Guide',
            title_zh='营养指南',
            content_en='Nutrition content',
            content_zh='营养内容',
            summary_en='Nutrition tips',
            summary_zh='营养小贴士',
            publish_date=datetime.utcnow()
        )
        db.session.add(article1)
        db.session.add(article2)
        db.session.commit()
    
    response = client.get('/api/v1/search?q=健康')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True
    assert data['data']['query'] == '健康'
    assert data['data']['count'] >= 1

def test_search_with_english_query(client):
    with app.app_context():
        article = Article(
            title_en='Healthy Living Tips',
            title_zh='健康生活技巧',
            content_en='Content about healthy living',
            content_zh='关于健康生活的内容',
            summary_en='Health tips',
            summary_zh='健康小贴士',
            publish_date=datetime.utcnow()
        )
        db.session.add(article)
        db.session.commit()
    
    response = client.get('/api/v1/search?q=Health&lang=en')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True
    assert data['data']['count'] >= 1

def test_search_with_limit(client):
    with app.app_context():
        for i in range(15):
            article = Article(
                title_en=f'Test Article {i}',
                title_zh=f'测试文章 {i}',
                content_en='Test content',
                content_zh='测试内容',
                summary_en='Test summary',
                summary_zh='测试摘要',
                publish_date=datetime.utcnow()
            )
            db.session.add(article)
        db.session.commit()
    
    response = client.get('/api/v1/search?q=测试&limit=5')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True
    assert len(data['data']['articles']) <= 5
