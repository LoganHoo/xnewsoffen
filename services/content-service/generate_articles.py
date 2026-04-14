import sys
sys.path.append('/Volumes/Xdata/workstation/xoffen/services/content-service')
from app import app, db, Article, Category, ArticleSource
from datetime import datetime, timedelta
import random
from trend_service import get_trending_keywords

def generate_articles():
    with app.app_context():
        categories = Category.query.all()
        sources = ArticleSource.query.all()
        
        if not sources:
            print('警告: 没有找到文章来源，请先运行 init_sources.py')
            return
        
        print(f'找到 {len(categories)} 个分类')
        print(f'找到 {len(sources)} 个文章来源')
        
        for category in categories:
            current_count = Article.query.filter_by(category_id=category.id).count()
            needed = 100 - current_count
            
            if needed <= 0:
                print(f'分类 {category.id} ({category.name_zh}): 已有 {current_count} 篇，无需生成')
                continue
            
            print(f'分类 {category.id} ({category.name_zh}): 当前 {current_count} 篇，需要生成 {needed} 篇')
            
            article_templates = {
                1: [
                    ("均衡饮食的重要性", "了解均衡饮食对保持健康的重要性。", "均衡饮食是健康的基础，包含蛋白质、碳水化合物、脂肪、维生素和矿物质的合理搭配。"),
                    ("地中海饮食的好处", "了解地中海饮食对健康的好处。", "地中海饮食富含橄榄油、鱼类、蔬菜和水果，有助于降低心血管疾病风险。"),
                    ("超级食物的营养价值", "探索超级食物的惊人营养价值。", "蓝莓、菠菜、核桃等超级食物富含抗氧化剂和营养素。"),
                    ("素食者的蛋白质来源", "了解植物性蛋白质来源。", "豆类、坚果、全谷物是优质的植物性蛋白质来源。"),
                    ("控制糖分摄入", "学会控制日常糖分摄入。", "过多的糖分摄入会导致肥胖、糖尿病等健康问题。"),
                    ("膳食纤维的重要性", "膳食纤维对消化系统的益处。", "膳食纤维有助于消化、预防便秘、降低胆固醇。"),
                    ("维生素D的获取", "如何获得足够的维生素D。", "阳光照射、鱼类、蛋黄是维生素D的主要来源。"),
                    ("健康早餐的选择", "选择营养丰富的早餐。", "燕麦、鸡蛋、水果是理想的健康早餐组合。"),
                    ("低GI饮食的好处", "了解低升糖指数饮食的优势。", "低GI食物有助于控制血糖、维持能量稳定。"),
                    ("健康零食推荐", "选择健康的零食替代品。", "坚果、水果、酸奶是健康的零食选择。"),
                ],
                2: [
                    ("有氧运动的好处", "了解有氧运动的健康益处。", "跑步、游泳、骑行等有氧运动增强心肺功能。"),
                    ("力量训练入门", "开始你的力量训练之旅。", "哑铃、杠铃训练可以增强肌肉力量。"),
                    ("瑜伽的身心健康", "瑜伽对身心健康的双重益处。", "瑜伽结合体式和呼吸，提升柔韧性和内心平静。"),
                    ("HIIT高效燃脂", "高强度间歇训练的优势。", "HIIT在短时间内燃烧大量卡路里，提升代谢。"),
                    ("跑步的正确姿势", "掌握正确的跑步技巧。", "保持身体挺直、步幅适中、着地轻盈。"),
                    ("家庭健身计划", "在家也能有效锻炼。", "俯卧撑、深蹲、平板支撑等动作无需器械。"),
                    ("拉伸的重要性", "运动前后拉伸的必要性。", "拉伸预防运动损伤、促进恢复、提高柔韧性。"),
                    ("游泳的全身锻炼", "游泳是理想的全身运动。", "游泳锻炼全身肌肉，对关节友好。"),
                    ("骑行的好处", "骑行的健康益处。", "骑行增强下肢力量、改善心肺功能。"),
                    ("健身计划制定", "制定个性化的健身计划。", "根据目标、时间、身体状况制定合理计划。"),
                ],
                3: [
                    ("压力管理技巧", "学会有效管理日常压力。", "深呼吸、冥想、运动是有效的压力缓解方法。"),
                    ("改善睡眠质量", "提升睡眠质量的实用建议。", "保持规律作息、创造舒适睡眠环境。"),
                    ("正念冥想入门", "开始正念冥想练习。", "专注当下、观察呼吸、接纳感受。"),
                    ("情绪调节方法", "掌握情绪调节的技巧。", "认知重构、情绪表达、积极应对。"),
                    ("焦虑症状识别", "了解焦虑的常见症状。", "心悸、出汗、紧张不安是焦虑的典型表现。"),
                    ("抑郁的早期信号", "识别抑郁的早期迹象。", "持续低落、兴趣减退、精力不足需要关注。"),
                    ("社交支持的重要性", "建立健康的社交支持网络。", "家人、朋友、社区是重要的情感支持。"),
                    ("工作与生活平衡", "实现工作与生活的平衡。", "设定边界、学会拒绝、优先自我照顾。"),
                    ("心理健康自查", "定期进行心理健康评估。", "关注情绪变化、睡眠质量、社交状态。"),
                    ("专业心理咨询", "何时寻求专业帮助。", "症状持续、影响日常生活时及时寻求心理咨询。"),
                ],
                4: [
                    ("流感预防措施", "有效预防季节性流感。", "接种疫苗、勤洗手、戴口罩、保持距离。"),
                    ("高血压管理", "控制血压的健康方法。", "低盐饮食、规律运动、药物治疗、定期监测。"),
                    ("糖尿病预防", "降低糖尿病风险的生活方式。", "控制体重、健康饮食、增加运动、定期体检。"),
                    ("心血管健康", "保护心血管系统。", "戒烟限酒、健康饮食、规律运动、管理压力。"),
                    ("癌症早期筛查", "重视癌症的早期发现。", "定期体检、关注异常症状、及时就医。"),
                    ("骨质疏松预防", "维护骨骼健康。", "补充钙和维生素D、负重运动、避免吸烟饮酒。"),
                    ("疫苗接种指南", "了解必要的疫苗接种。", "流感疫苗、HPV疫苗、新冠疫苗等。"),
                    ("慢性病管理", "有效管理慢性疾病。", "遵医嘱用药、定期复查、生活方式调整。"),
                    ("传染病预防", "预防常见传染病。", "个人卫生、环境清洁、食品卫生、疫苗接种。"),
                    ("健康体检重要性", "定期体检的必要性。", "早期发现问题、及时干预、预防疾病发展。"),
                ],
                5: [
                    ("可穿戴健康设备", "智能设备助力健康管理。", "智能手表、健康手环监测心率、睡眠、运动。"),
                    ("远程医疗的发展", "在线医疗服务的优势。", "便捷、高效、覆盖面广的医疗新模式。"),
                    ("AI医疗诊断", "人工智能在医疗中的应用。", "AI辅助诊断提高准确性和效率。"),
                    ("基因检测技术", "了解基因检测的用途。", "疾病风险评估、药物反应预测、祖先溯源。"),
                    ("3D打印医疗", "3D打印在医疗领域的应用。", "定制义肢、器官模型、药物制造。"),
                    ("虚拟现实治疗", "VR在心理治疗中的应用。", "恐惧症治疗、疼痛管理、康复训练。"),
                    ("健康APP推荐", "实用的健康管理应用。", "运动追踪、饮食记录、睡眠监测APP。"),
                    ("电子健康档案", "数字化健康管理的优势。", "信息整合、便捷查询、数据共享。"),
                    ("医疗大数据", "大数据在医疗中的价值。", "疾病预测、医疗资源优化、个性化治疗。"),
                    ("未来医疗趋势", "医疗科技的发展方向。", "精准医疗、预防为主、智能化、个性化。"),
                ]
            }
            
            templates = article_templates.get(category.id, article_templates[1])
            
            for i in range(needed):
                template = random.choice(templates)
                source = random.choice(sources)
                keywords = get_trending_keywords('zh')
                base_date = datetime.utcnow() - timedelta(days=random.randint(0, 365))
                
                article = Article(
                    title_en=template[0],
                    title_zh=template[0],
                    content_en=template[2] * 50,
                    content_zh=template[2] * 50,
                    summary_en=template[1],
                    summary_zh=template[1],
                    category_id=category.id,
                    author="Health Expert",
                    publish_date=base_date - timedelta(hours=random.randint(0, 24)),
                    view_count=random.randint(0, 1000),
                    like_count=random.randint(0, 500),
                    share_count=random.randint(0, 200),
                    source_id=source.id,
                    source_url=f"{source.url}/article/{random.randint(1000, 9999)}",
                    is_collected=True,
                    collection_status='completed',
                    keywords=','.join(keywords[:5])
                )
                
                db.session.add(article)
                
                if (i + 1) % 20 == 0:
                    db.session.commit()
                    print(f'分类 {category.id}: 已生成 {i + 1}/{needed} 篇')
            
            db.session.commit()
            print(f'分类 {category.id}: 完成！共生成 {needed} 篇文章')
        
        print('\n最终统计:')
        for category in categories:
            count = Article.query.filter_by(category_id=category.id).count()
            print(f'分类 {category.id} ({category.name_zh}): {count} 篇')

if __name__ == '__main__':
    generate_articles()