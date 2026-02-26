from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class Category(db.Model):
    __tablename__ = 'categories'
    id = db.Column(db.Integer, primary_key=True)
    name_en = db.Column(db.String(50), nullable=False)
    name_zh = db.Column(db.String(50), nullable=False)
    slug = db.Column(db.String(50), unique=True, nullable=False)
    articles = db.relationship('Article', backref='category', lazy=True)

class Article(db.Model):
    __tablename__ = 'articles'
    id = db.Column(db.Integer, primary_key=True)
    title_en = db.Column(db.String(200), nullable=False)
    title_zh = db.Column(db.String(200), nullable=False)
    content_en = db.Column(db.Text, nullable=False)
    content_zh = db.Column(db.Text, nullable=False)
    summary_en = db.Column(db.String(500))
    summary_zh = db.Column(db.String(500))
    category_id = db.Column(db.Integer, db.ForeignKey('categories.id'))
    cover_image = db.Column(db.String(255))
    author = db.Column(db.String(100))
    publish_date = db.Column(db.DateTime)
    view_count = db.Column(db.Integer, default=0)
    like_count = db.Column(db.Integer, default=0)
    share_count = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    source_url = db.Column(db.String(500))
    is_collected = db.Column(db.Boolean, default=False)
    collection_status = db.Column(db.String(20), default='pending')

class ArticleSource(db.Model):
    __tablename__ = 'article_sources'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    url = db.Column(db.String(500), nullable=False)
    source_type = db.Column(db.String(50), nullable=False)
    config = db.Column(db.Text)
    is_active = db.Column(db.Boolean, default=True)
    last_collection = db.Column(db.DateTime)
    collection_interval = db.Column(db.Integer, default=3600)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class CollectionTask(db.Model):
    __tablename__ = 'collection_tasks'
    id = db.Column(db.Integer, primary_key=True)
    source_id = db.Column(db.Integer, db.ForeignKey('article_sources.id'))
    status = db.Column(db.String(20), default='pending')
    articles_collected = db.Column(db.Integer, default=0)
    error_message = db.Column(db.Text)
    started_at = db.Column(db.DateTime)
    completed_at = db.Column(db.DateTime)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class AdPosition(db.Model):
    __tablename__ = 'ad_positions'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), nullable=False)
    slug = db.Column(db.String(50), unique=True, nullable=False)
    description = db.Column(db.String(200))
    position_type = db.Column(db.String(50), nullable=False)
    width = db.Column(db.Integer)
    height = db.Column(db.Integer)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Advertisement(db.Model):
    __tablename__ = 'advertisements'
    id = db.Column(db.Integer, primary_key=True)
    position_id = db.Column(db.Integer, db.ForeignKey('ad_positions.id'))
    title = db.Column(db.String(200))
    ad_code = db.Column(db.Text, nullable=False)
    image_url = db.Column(db.String(500))
    link_url = db.Column(db.String(500))
    start_date = db.Column(db.DateTime)
    end_date = db.Column(db.DateTime)
    priority = db.Column(db.Integer, default=0)
    is_active = db.Column(db.Boolean, default=True)
    click_count = db.Column(db.Integer, default=0)
    impression_count = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
