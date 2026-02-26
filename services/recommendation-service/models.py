from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Article(db.Model):
    __tablename__ = 'articles'
    
    id = db.Column(db.Integer, primary_key=True)
    title_en = db.Column(db.String(200), nullable=False)
    title_zh = db.Column(db.String(200), nullable=False)
    content_en = db.Column(db.Text, nullable=False)
    content_zh = db.Column(db.Text, nullable=False)
    summary_en = db.Column(db.String(500))
    summary_zh = db.Column(db.String(500))
    category_id = db.Column(db.Integer)
    cover_image = db.Column(db.String(255))
    author = db.Column(db.String(100))
    publish_date = db.Column(db.DateTime)
    view_count = db.Column(db.Integer, default=0)
    like_count = db.Column(db.Integer, default=0)
    share_count = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime)
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title_zh or self.title_en,
            'summary': self.summary_zh or self.summary_en,
            'coverImage': self.cover_image,
            'author': self.author,
            'publishDate': self.publish_date.isoformat() if self.publish_date else None,
            'viewCount': self.view_count,
            'likeCount': self.like_count
        }
