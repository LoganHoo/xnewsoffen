import pytest
import os

os.environ['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
os.environ['TESTING'] = 'True'

from app import app, db
from models import Article, Category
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

def test_get_articles_empty(client):
    response = client.get('/api/v1/articles')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True
    assert 'articles' in data['data']
    assert len(data['data']['articles']) == 0

def test_create_and_get_article(client):
    with app.app_context():
        category = Category(
            name_en='Health',
            name_zh='健康',
            slug='health'
        )
        db.session.add(category)
        db.session.commit()
        
        article = Article(
            title_en='Test Article',
            title_zh='测试文章',
            content_en='Test content',
            content_zh='测试内容',
            summary_en='Test summary',
            summary_zh='测试摘要',
            category_id=category.id,
            author='Test Author',
            publish_date=datetime.utcnow()
        )
        db.session.add(article)
        db.session.commit()
    
    response = client.get('/api/v1/articles')
    assert response.status_code == 200
    data = response.get_json()
    assert len(data['data']['articles']) == 1
    assert data['data']['articles'][0]['title'] == '测试文章'
