#!/usr/bin/env python3
"""
创建模拟采集文章
"""
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), 'services/content-service'))

from app import app, db
from models import Article, Category
from datetime import datetime

def create_mock_articles():
    """创建模拟采集的文章"""
    with app.app_context():
        # 获取分类
        categories = Category.query.all()
        if len(categories) < 5:
            print("分类数量不足，跳过创建模拟文章")
            return
        
        # 创建模拟采集的文章
        mock_articles = [
            {
                'title_en': 'New Study Reveals Benefits of Mediterranean Diet',
                'title_zh': '新研究揭示地中海饮食的好处',
                'content_en': 'A comprehensive study published in the Journal of the American Medical Association has found that adherence to a Mediterranean diet can significantly reduce the risk of cardiovascular disease. The study followed over 25,000 participants for a decade and found that those who closely followed the Mediterranean diet had a 30% lower risk of heart attacks and strokes.',
                'content_zh': '发表在《美国医学会杂志》上的一项综合研究发现，坚持地中海饮食可以显著降低心血管疾病的风险。该研究跟踪了超过25,000名参与者十年，发现那些密切遵循地中海饮食的人心脏病和中风的风险降低了30%。',
                'summary_en': 'Mediterranean diet reduces cardiovascular disease risk by 30% according to a new study.',
                'summary_zh': '根据新研究，地中海饮食可将心血管疾病风险降低30%。',
                'category_id': categories[0].id,
                'author': 'Medical Researcher',
                'source_url': 'https://example.com/health/mediterranean-diet',
                'is_collected': True,
                'collection_status': 'completed'
            },
            {
                'title_en': 'Breakthrough in Alzheimer\'s Treatment Shows Promise',
                'title_zh': '阿尔茨海默病治疗的突破显示希望',
                'content_en': 'Researchers at a leading medical institute have announced a breakthrough in Alzheimer\'s treatment that could potentially slow the progression of the disease. The new drug targets amyloid plaques in the brain and has shown promising results in early clinical trials. Patients receiving the treatment showed significant improvement in cognitive function compared to the placebo group.',
                'content_zh': '一家领先医学研究所的研究人员宣布了阿尔茨海默病治疗的突破，可能减缓疾病的进展。这种新药物针对大脑中的淀粉样蛋白斑块，并在早期临床试验中显示出有希望的结果。接受治疗的患者与安慰剂组相比显示出认知功能的显著改善。',
                'summary_en': 'New Alzheimer\'s drug targeting amyloid plaques shows promise in clinical trials.',
                'summary_zh': '针对淀粉样蛋白斑块的新阿尔茨海默药物在临床试验中显示出希望。',
                'category_id': categories[3].id,
                'author': 'Neurology Expert',
                'source_url': 'https://example.com/health/alzheimer-treatment',
                'is_collected': True,
                'collection_status': 'completed'
            },
            {
                'title_en': 'Exercise Linked to Improved Mental Health in Pandemic',
                'title_zh': '疫情期间运动与改善心理健康相关',
                'content_en': 'A global study conducted during the pandemic has found a strong correlation between regular exercise and better mental health outcomes. People who maintained physical activity routines reported lower levels of anxiety, depression, and stress compared to those who became sedentary. The study highlights the importance of maintaining exercise habits even during challenging times.',
                'content_zh': '在疫情期间进行的一项全球研究发现，定期锻炼与更好的心理健康结果之间存在很强的相关性。与久坐不动的人相比，保持体育活动习惯的人报告的焦虑、抑郁和压力水平较低。该研究强调了即使在充满挑战的时期也要保持锻炼习惯的重要性。',
                'summary_en': 'Regular exercise during pandemic linked to lower anxiety, depression, and stress levels.',
                'summary_zh': '疫情期间定期锻炼与较低的焦虑、抑郁和压力水平相关。',
                'category_id': categories[2].id,
                'author': 'Public Health Expert',
                'source_url': 'https://example.com/health/exercise-mental-health',
                'is_collected': True,
                'collection_status': 'completed'
            },
            {
                'title_en': 'AI Technology Revolutionizes Cancer Detection',
                'title_zh': 'AI技术革命性地改变癌症检测',
                'content_en': 'Artificial intelligence is transforming cancer detection with unprecedented accuracy. New AI systems can identify cancer cells in medical images with 95% accuracy, surpassing human radiologists. This breakthrough technology enables earlier detection of cancer, significantly improving treatment outcomes and survival rates. Several hospitals have already implemented AI-assisted diagnosis systems.',
                'content_zh': '人工智能正在以前所未有的准确性改变癌症检测。新的人工智能系统可以以95%的准确性识别医学图像中的癌细胞，超越了人类放射科医生。这项突破性技术能够更早发现癌症，显著改善治疗结果和生存率。几家医院已经实施了人工智能辅助诊断系统。',
                'summary_en': 'AI cancer detection achieves 95% accuracy, improving early diagnosis and treatment outcomes.',
                'summary_zh': 'AI癌症检测达到95%的准确性，改善早期诊断和治疗结果。',
                'category_id': categories[4].id,
                'author': 'Technology Expert',
                'source_url': 'https://example.com/health/ai-cancer-detection',
                'is_collected': True,
                'collection_status': 'completed'
            },
            {
                'title_en': 'Sleep Quality Directly Impacts Immune System Function',
                'title_zh': '睡眠质量直接影响免疫系统功能',
                'content_en': 'Recent research has established a direct link between sleep quality and immune system effectiveness. Studies show that individuals who consistently get 7-8 hours of quality sleep per night have stronger immune responses to vaccines and infections. Poor sleep disrupts the production of cytokines, proteins crucial for immune response, making people more susceptible to illnesses.',
                'content_zh': '最近的研究确立了睡眠质量与免疫系统有效性之间的直接联系。研究表明，每晚持续获得7-8小时优质睡眠的个体对疫苗和感染有更强的免疫反应。睡眠不良会干扰细胞因子的产生，这些蛋白质对免疫反应至关重要，使人们更容易患病。',
                'summary_en': 'Quality sleep strengthens immune response by supporting cytokine production.',
                'summary_zh': '优质睡眠通过支持细胞因子产生来增强免疫反应。',
                'category_id': categories[1].id,
                'author': 'Sleep Researcher',
                'source_url': 'https://example.com/health/sleep-immunity',
                'is_collected': True,
                'collection_status': 'completed'
            }
        ]
        
        # 检查是否已有足够的文章
        existing_count = Article.query.filter_by(is_collected=True).count()
        if existing_count >= 15:
            print(f"已有 {existing_count} 篇文章，跳过创建模拟文章")
            return
        
        # 添加模拟文章
        added_count = 0
        for article_data in mock_articles:
            # 检查是否已存在
            existing = Article.query.filter_by(source_url=article_data['source_url']).first()
            if existing:
                continue
                
            article = Article(
                title_en=article_data['title_en'],
                title_zh=article_data['title_zh'],
                content_en=article_data['content_en'],
                content_zh=article_data['content_zh'],
                summary_en=article_data['summary_en'],
                summary_zh=article_data['summary_zh'],
                category_id=article_data['category_id'],
                author=article_data['author'],
                source_url=article_data['source_url'],
                is_collected=article_data['is_collected'],
                collection_status=article_data['collection_status'],
                publish_date=datetime.utcnow()
            )
            db.session.add(article)
            added_count += 1
        
        db.session.commit()
        print(f"成功添加 {added_count} 篇模拟文章")

if __name__ == '__main__':
    create_mock_articles()