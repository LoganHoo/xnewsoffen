from flask_marshmallow import Marshmallow
from models import Article, Category

ma = Marshmallow()

class CategorySchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Category

class ArticleSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Article
        include_fk = True
