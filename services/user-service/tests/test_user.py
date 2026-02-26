import pytest
import os

os.environ['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
os.environ['TESTING'] = 'True'

from app import app, db
from models import User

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

def test_get_users_empty(client):
    response = client.get('/api/v1/users')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True
    assert 'users' in data['data']
    assert len(data['data']['users']) == 0

def test_create_and_get_user(client):
    with app.app_context():
        user = User(
            username='testuser',
            email='test@example.com',
            first_name='Test',
            last_name='User'
        )
        user.set_password('testpassword123')
        db.session.add(user)
        db.session.commit()
    
    response = client.get('/api/v1/users')
    assert response.status_code == 200
    data = response.get_json()
    assert len(data['data']['users']) == 1
    assert data['data']['users'][0]['username'] == 'testuser'
    assert data['data']['users'][0]['email'] == 'test@example.com'
