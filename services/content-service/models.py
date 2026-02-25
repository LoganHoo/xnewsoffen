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
