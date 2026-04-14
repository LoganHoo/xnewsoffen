#!/usr/bin/env python3
"""
为每个分类添加更多文章，确保每个分类至少有10篇文章
"""

from app import app
from models import db, Article, Category
from datetime import datetime, timedelta
import random

def add_more_articles():
    with app.app_context():
        print("=== 为每个分类添加更多文章 ===")
        
        # 获取所有分类
        categories = Category.query.all()
        
        # 为每个分类准备的文章数据
        articles_data = {
            1: [  # 营养健康
                {
                    'title_en': 'The Power of Antioxidants in Your Diet',
                    'title_zh': '饮食中抗氧化剂的力量',
                    'summary_en': 'Learn how antioxidants can protect your body from damage and boost overall health.',
                    'summary_zh': '了解抗氧化剂如何保护您的身体免受损害并提升整体健康。',
                    'content_en': '<p>Antioxidants are compounds that help protect your cells from damage caused by free radicals. These unstable molecules can contribute to aging and diseases like cancer.</p><p>Foods rich in antioxidants include berries, dark chocolate, pecans, artichokes, and beans. Adding these to your diet can help boost your overall health.</p>',
                    'content_zh': '<p>抗氧化剂是帮助保护细胞免受自由基损害的化合物。这些不稳定的分子可能导致衰老和癌症等疾病。</p><p>富含抗氧化剂的食物包括浆果、黑巧克力、山核桃、洋蓟和豆类。将这些食物添加到您的饮食中可以帮助提升整体健康。</p>',
                    'author': 'Dr. Sarah Johnson',
                },
                {
                    'title_en': 'Understanding Food Labels: A Complete Guide',
                    'title_zh': '理解食品标签：完整指南',
                    'summary_en': 'Learn how to read and understand food labels to make healthier choices.',
                    'summary_zh': '学习如何阅读和理解食品标签，以做出更健康的选择。',
                    'content_en': '<p>Food labels can be confusing, but understanding them is crucial for making healthy choices. This guide breaks down the key components of nutrition labels.</p><p>Pay attention to serving sizes, daily values, and ingredient lists. Remember that ingredients are listed in order of weight, with the heaviest ingredients first.</p>',
                    'content_zh': '<p>食品标签可能令人困惑，但理解它们对于做出健康选择至关重要。本指南分解了营养标签的关键组成部分。</p><p>注意份量大小、每日值和成分列表。请记住，成分按重量顺序列出，最重的成分排在最前面。</p>',
                    'author': 'Emma Wilson',
                },
                {
                    'title_en': 'The Benefits of Plant-Based Eating',
                    'title_zh': '植物性饮食的好处',
                    'summary_en': 'Discover the health and environmental benefits of a plant-based diet.',
                    'summary_zh': '发现植物性饮食的健康和环境好处。',
                    'content_en': '<p>Plant-based diets focus on foods primarily from plants. This includes not only fruits and vegetables, but also nuts, seeds, oils, whole grains, legumes, and beans.</p><p>Research suggests that plant-based diets can help prevent or manage chronic diseases and are better for the environment.</p>',
                    'content_zh': '<p>植物性饮食主要关注来自植物的食物。这不仅包括水果和蔬菜，还包括坚果、种子、油、全谷物、豆类和豆子。</p><p>研究表明，植物性饮食可以帮助预防或管理慢性疾病，并且对环境更有益。</p>',
                    'author': 'Dr. Michael Green',
                },
                {
                    'title_en': 'Hydration: The Key to Better Health',
                    'title_zh': '补水：改善健康的关键',
                    'summary_en': 'Learn why proper hydration is essential for your health and how to stay properly hydrated.',
                    'summary_zh': '了解为什么适当补水对您的健康至关重要，以及如何保持适当的水分。',
                    'content_en': '<p>Water makes up about 60% of your body weight and is involved in many essential functions. Proper hydration is crucial for overall health.</p><p>The amount of water you need depends on various factors including your age, activity level, and climate. Listen to your body and drink when you feel thirsty.</p>',
                    'content_zh': '<p>水约占您体重的60%，并参与许多重要功能。适当补水对整体健康至关重要。</p><p>您需要的水量取决于多种因素，包括您的年龄、活动水平和气候。倾听您的身体，在感到口渴时喝水。</p>',
                    'author': 'Dr. Lisa Chen',
                },
                {
                    'title_en': 'The Truth About Sugar and Your Health',
                    'title_zh': '糖与健康的真相',
                    'summary_en': 'Uncover the facts about sugar consumption and its effects on your health.',
                    'summary_zh': '揭示糖分消费及其对健康影响的事实。',
                    'content_en': '<p>Excessive sugar consumption has been linked to various health issues including obesity, type 2 diabetes, and heart disease.</p><p>Natural sugars found in fruits are generally healthy, but added sugars in processed foods should be limited. The American Heart Association recommends no more than 6 teaspoons of added sugar per day for women and 9 for men.</p>',
                    'content_zh': '<p>过量糖分消费与多种健康问题相关，包括肥胖、2型糖尿病和心脏病。</p><p>水果中发现的天然糖通常是健康的，但加工食品中的添加糖应限制。美国心脏协会建议女性每天不超过6茶匙添加糖，男性不超过9茶匙。</p>',
                    'author': 'Dr. Robert Martinez',
                },
                {
                    'title_en': 'Protein: Building Blocks of a Healthy Diet',
                    'title_zh': '蛋白质：健康饮食的构建块',
                    'summary_en': 'Understanding the importance of protein in your diet and the best sources.',
                    'summary_zh': '了解蛋白质在您饮食中的重要性和最佳来源。',
                    'content_en': '<p>Protein is an essential macronutrient that plays a crucial role in building and repairing tissues, making enzymes and hormones, and supporting overall growth.</p><p>Good sources of protein include lean meats, fish, eggs, dairy products, legumes, nuts, and seeds. The amount you need depends on your age, sex, and activity level.</p>',
                    'content_zh': '<p>蛋白质是一种必需的宏量营养素，在构建和修复组织、制造酶和激素以及支持整体生长方面起着关键作用。</p><p>蛋白质的良好来源包括瘦肉、鱼、鸡蛋、乳制品、豆类、坚果和种子。您需要的量取决于您的年龄、性别和活动水平。</p>',
                    'author': 'Jennifer Adams',
                },
                {
                    'title_en': 'The Role of Fiber in Digestive Health',
                    'title_zh': '纤维在消化健康中的作用',
                    'summary_en': 'Learn how dietary fiber supports digestive health and where to find it.',
                    'summary_zh': '了解膳食纤维如何支持消化健康以及在哪里可以找到它。',
                    'content_en': '<p>Dietary fiber is a type of carbohydrate that the body cannot digest. It passes through your digestive system relatively intact, providing bulk and helping prevent constipation.</p><p>There are two types of fiber: soluble and insoluble. Both are important for health. Good sources include whole grains, fruits, vegetables, nuts, and legumes.</p>',
                    'content_zh': '<p>膳食纤维是身体无法消化的一种碳水化合物。它相对完整地通过您的消化系统，提供体积并帮助预防便秘。</p><p>纤维有两种类型：可溶性和不溶性。两者都对健康很重要。良好来源包括全谷物、水果、蔬菜、坚果和豆类。</p>',
                    'author': 'Dr. Susan Lee',
                },
                {
                    'title_en': 'Vitamins and Minerals: Essential Micronutrients',
                    'title_zh': '维生素和矿物质：必需微量营养素',
                    'summary_en': 'Understanding the importance of vitamins and minerals in your diet.',
                    'summary_zh': '了解维生素和矿物质在您饮食中的重要性。',
                    'content_en': '<p>Vitamins and minerals are essential micronutrients that your body needs in small amounts to function properly. They play crucial roles in growth, immune function, and overall health.</p><p>Eating a varied diet rich in fruits, vegetables, whole grains, and lean proteins can help ensure you get all the vitamins and minerals your body needs.</p>',
                    'content_zh': '<p>维生素和矿物质是必需的微量营养素，您的身体需要少量来正常运作。它们在生长、免疫功能和整体健康中起着关键作用。</p><p>吃富含水果、蔬菜、全谷物和瘦蛋白的多样化饮食可以帮助确保您获得身体所需的所有维生素和矿物质。</p>',
                    'author': 'Dr. David Brown',
                },
                {
                    'title_en': 'The Gut-Brain Connection: How Your Diet Affects Mood',
                    'title_zh': '肠脑连接：饮食如何影响情绪',
                    'summary_en': 'Exploring the connection between gut health and mental well-being.',
                    'summary_zh': '探索肠道健康与心理健康之间的联系。',
                    'content_en': '<p>Research has revealed a strong connection between gut health and mental well-being. The gut microbiome can influence mood, stress levels, and even cognitive function.</p><p>A diet rich in fiber, fermented foods, and diverse plant foods can support a healthy gut microbiome, potentially improving mood and reducing anxiety.</p>',
                    'content_zh': '<p>研究揭示了肠道健康与心理健康之间的强烈联系。肠道微生物组可以影响情绪、压力水平，甚至认知功能。</p><p>富含纤维、发酵食品和多样化植物食品的饮食可以支持健康的肠道微生物组，可能改善情绪并减少焦虑。</p>',
                    'author': 'Dr. Maria Garcia',
                },
            ],
            2: [  # 运动健身
                {
                    'title_en': 'The Science Behind Muscle Building',
                    'title_zh': '肌肉构建背后的科学',
                    'summary_en': 'Understanding the physiological processes that lead to muscle growth.',
                    'summary_zh': '了解导致肌肉增长的生理过程。',
                    'content_en': '<p>Muscle building, or hypertrophy, occurs when muscle fibers are damaged through resistance training and then repair and grow thicker and stronger.</p><p>This process requires adequate protein intake, proper rest, and consistent training. Progressive overload is key to continued muscle growth.</p>',
                    'content_zh': '<p>肌肉构建或肥大发生在肌肉纤维通过抗阻训练受损，然后修复并变得更厚更强壮时。</p><p>这个过程需要充足的蛋白质摄入、适当的休息和持续的训练。渐进式超负荷是持续肌肉增长的关键。</p>',
                    'author': 'Mike Thompson',
                },
                {
                    'title_en': 'Cardio vs. Strength Training: Finding the Right Balance',
                    'title_zh': '有氧运动与力量训练：找到正确的平衡',
                    'summary_en': 'How to combine cardiovascular and strength training for optimal fitness.',
                    'summary_zh': '如何结合心血管和力量训练以获得最佳健身效果。',
                    'content_en': '<p>Both cardio and strength training offer unique benefits. Cardio improves heart health and endurance, while strength training builds muscle and boosts metabolism.</p><p>The ideal balance depends on your goals, but most fitness experts recommend a combination of both for optimal health and fitness.</p>',
                    'content_zh': '<p>有氧运动和力量训练都提供独特的好处。有氧运动改善心脏健康和耐力，而力量训练建立肌肉并促进新陈代谢。</p><p>理想的平衡取决于您的目标，但大多数健身专家建议两者结合以获得最佳健康和健身效果。</p>',
                    'author': 'Sarah Johnson',
                },
                {
                    'title_en': 'The Importance of Warm-Up and Cool-Down',
                    'title_zh': '热身和冷却的重要性',
                    'summary_en': 'Why proper warm-up and cool-down routines are essential for injury prevention.',
                    'summary_zh': '为什么适当的热身和冷却程序对于预防伤害至关重要。',
                    'content_en': '<p>Warm-ups prepare your body for exercise by increasing blood flow to muscles and raising body temperature. Cool-downs help your body return to its resting state gradually.</p><p>Skipping these components increases your risk of injury and can lead to muscle soreness. A proper warm-up should last 5-10 minutes, and cool-downs should include stretching.</p>',
                    'content_zh': '<p>热身通过增加肌肉血流量和提高体温来为您的身体准备运动。冷却帮助您的身体逐渐恢复到休息状态。</p><p>跳过这些组件会增加您的受伤风险并可能导致肌肉酸痛。适当的热身应持续5-10分钟，冷却应包括拉伸。</p>',
                    'author': 'Dr. Emily Davis',
                },
                {
                    'title_en': 'High-Intensity Interval Training (HIIT) Explained',
                    'title_zh': '高强度间歇训练（HIIT）解释',
                    'summary_en': 'Understanding the benefits and proper execution of HIIT workouts.',
                    'summary_zh': '了解HIIT训练的好处和正确执行。',
                    'content_en': '<p>HIIT involves short bursts of intense exercise followed by brief recovery periods. This training method is time-efficient and can improve both aerobic and anaerobic fitness.</p><p>Research shows that HIIT can boost metabolism, improve insulin sensitivity, and enhance cardiovascular health. However, it\'s important to start gradually and listen to your body.</p>',
                    'content_zh': '<p>HIIT涉及短暂的高强度运动爆发，随后是短暂的恢复期。这种训练方法时间效率高，可以改善有氧和无氧健身。</p><p>研究表明，HIIT可以促进新陈代谢，改善胰岛素敏感性，并增强心血管健康。然而，重要的是逐渐开始并倾听您的身体。</p>',
                    'author': 'Alex Rodriguez',
                },
                {
                    'title_en': 'Flexibility and Mobility: The Forgotten Components of Fitness',
                    'title_zh': '灵活性和机动性：被遗忘的健身组件',
                    'summary_en': 'Why flexibility and mobility are crucial for overall fitness and injury prevention.',
                    'summary_zh': '为什么灵活性和机动性对整体健身和伤害预防至关重要。',
                    'content_en': '<p>Flexibility refers to the range of motion around a joint, while mobility is the ability to move a joint through its full range of motion.</p><p>Regular stretching and mobility exercises can improve posture, reduce injury risk, and enhance athletic performance. These components are often neglected but are essential for well-rounded fitness.</p>',
                    'content_zh': '<p>灵活性是指关节周围的运动范围，而机动性是关节通过其完整运动范围移动的能力。</p><p>定期拉伸和机动性练习可以改善姿势，减少受伤风险，并提高运动表现。这些组件经常被忽视，但对全面的健身至关重要。</p>',
                    'author': 'Jessica Liu',
                },
                {
                    'title_en': 'The Role of Nutrition in Athletic Performance',
                    'title_zh': '营养在运动表现中的作用',
                    'summary_en': 'How proper nutrition can enhance your athletic performance and recovery.',
                    'summary_zh': '适当的营养如何增强您的运动表现和恢复。',
                    'content_en': '<p>Nutrition plays a crucial role in athletic performance. The right balance of macronutrients and proper timing can significantly impact energy levels, performance, and recovery.</p><p>Carbohydrates provide energy, protein supports muscle repair, and fats support hormone production. Hydration is also critical for optimal performance.</p>',
                    'content_zh': '<p>营养在运动表现中起着关键作用。宏量营养素的正确平衡和适当的时间安排可以显著影响能量水平、表现和恢复。</p><p>碳水化合物提供能量，蛋白质支持肌肉修复，脂肪支持激素产生。水分补充也是最佳表现的关键。</p>',
                    'author': 'Dr. Mark Wilson',
                },
                {
                    'title_en': 'Common Fitness Myths Debunked',
                    'title_zh': '常见健身误区揭秘',
                    'summary_en': 'Separating fitness facts from fiction to help you achieve better results.',
                    'summary_zh': '区分健身事实与虚构，帮助您获得更好的结果。',
                    'content_en': '<p>The fitness world is full of myths and misconceptions. From "no pain, no gain" to "spot reduction," many common beliefs are not supported by science.</p><p>Understanding the facts can help you train more effectively and safely. Remember that consistency, proper form, and balanced training are more important than extreme measures.</p>',
                    'content_zh': '<p>健身世界充满了误区和误解。从"没有痛苦，没有收获"到"局部减脂"，许多常见信念没有科学支持。</p><p>了解事实可以帮助您更有效、更安全地训练。记住，一致性、正确的形式和平衡的训练比极端措施更重要。</p>',
                    'author': 'Tom Anderson',
                },
                {
                    'title_en': 'Building a Sustainable Home Gym',
                    'title_zh': '建立可持续的家庭健身房',
                    'summary_en': 'Tips for creating an effective home workout space on any budget.',
                    'summary_zh': '在任何预算上创建有效家庭锻炼空间的技巧。',
                    'content_en': '<p>A home gym can be a convenient and cost-effective alternative to a gym membership. The key is to choose versatile equipment that matches your fitness goals and available space.</p><p>Start with basics like resistance bands, dumbbells, and a yoga mat. You can gradually add more equipment as your fitness level and budget allow.</p>',
                    'content_zh': '<p>家庭健身房可以是健身房会员的方便且经济实惠的替代方案。关键是选择符合您健身目标和可用空间的多功能设备。</p><p>从基础开始，如阻力带、哑铃和瑜伽垫。随着您的健身水平和预算允许，您可以逐渐添加更多设备。</p>',
                    'author': 'Rachel Green',
                },
                {
                    'title_en': 'The Psychology of Exercise Motivation',
                    'title_zh': '锻炼动机的心理学',
                    'summary_en': 'Understanding what drives us to exercise and how to stay motivated.',
                    'summary_zh': '了解驱使我们锻炼的动力以及如何保持动力。',
                    'content_en': '<p>Exercise motivation is complex and influenced by various factors including personality, goals, and social environment. Understanding these factors can help you maintain a consistent routine.</p><p>Setting realistic goals, finding activities you enjoy, and building a support system can all contribute to long-term exercise adherence.</p>',
                    'content_zh': '<p>锻炼动机是复杂的，受多种因素影响，包括个性、目标和社会环境。了解这些因素可以帮助您保持一致的常规。</p><p>设定现实的目标，找到您喜欢的活动，并建立支持系统，都有助于长期坚持锻炼。</p>',
                    'author': 'Dr. Lisa Park',
                },
            ],
            3: [  # 心理健康
                {
                    'title_en': 'Understanding Anxiety: Symptoms and Coping Strategies',
                    'title_zh': '理解焦虑：症状和应对策略',
                    'summary_en': 'Learn to recognize anxiety symptoms and effective ways to manage them.',
                    'summary_zh': '学习识别焦虑症状和有效管理它们的方法。',
                    'content_en': '<p>Anxiety is a normal reaction to stress, but when it becomes excessive, it can interfere with daily life. Common symptoms include excessive worry, restlessness, and physical symptoms like increased heart rate.</p><p>Coping strategies include deep breathing exercises, mindfulness meditation, regular physical activity, and seeking professional help when needed.</p>',
                    'content_zh': '<p>焦虑是对压力的正常反应，但当它变得过度时，可能会干扰日常生活。常见症状包括过度担忧、不安和心率加快等身体症状。</p><p>应对策略包括深呼吸练习、正念冥想、定期体育活动，以及在需要时寻求专业帮助。</p>',
                    'author': 'Dr. Sarah Mitchell',
                },
                {
                    'title_en': 'The Benefits of Mindfulness Meditation',
                    'title_zh': '正念冥想的好处',
                    'summary_en': 'How mindfulness practice can improve mental health and well-being.',
                    'summary_zh': '正念练习如何改善心理健康和福祉。',
                    'content_en': '<p>Mindfulness meditation involves focusing on the present moment without judgment. Regular practice can reduce stress, improve focus, and enhance emotional regulation.</p><p>Research shows that mindfulness can physically change the brain, strengthening areas associated with attention and emotional regulation while reducing the size of the amygdala, which processes fear and anxiety.</p>',
                    'content_zh': '<p>正念冥想涉及专注于当下而不加判断。定期练习可以减轻压力，提高注意力，并增强情绪调节。</p><p>研究表明，正念可以在物理上改变大脑，加强与注意力和情绪调节相关的区域，同时减少处理恐惧和焦虑的杏仁核的大小。</p>',
                    'author': 'Dr. James Chen',
                },
                {
                    'title_en': 'Building Resilience in Challenging Times',
                    'title_zh': '在挑战时期建立韧性',
                    'summary_en': 'Strategies for developing mental resilience and coping with adversity.',
                    'summary_zh': '发展心理韧性和应对逆境的策略。',
                    'content_en': '<p>Resilience is the ability to adapt and bounce back from adversity. It\'s not about avoiding stress, but rather learning to cope with it effectively.</p><p>Building resilience involves developing strong relationships, maintaining a positive outlook, accepting change, and taking care of your physical health through proper nutrition, exercise, and sleep.</p>',
                    'content_zh': '<p>韧性是适应并从逆境中恢复的能力。它不是关于避免压力，而是学习有效应对它。</p><p>建立韧性包括发展牢固的关系，保持积极的前景，接受变化，并通过适当的营养、锻炼和睡眠照顾您的身体健康。</p>',
                    'author': 'Dr. Maria Rodriguez',
                },
                {
                    'title_en': 'The Impact of Sleep on Mental Health',
                    'title_zh': '睡眠对心理健康的影响',
                    'summary_en': 'Understanding the crucial connection between sleep quality and psychological well-being.',
                    'summary_zh': '了解睡眠质量与心理健康之间的关键联系。',
                    'content_en': '<p>Sleep plays a vital role in mental health. Poor sleep can contribute to mood disorders, anxiety, and cognitive problems, while good sleep supports emotional regulation and mental clarity.</p><p>Adults should aim for 7-9 hours of quality sleep per night. Establishing a consistent sleep schedule and creating a relaxing bedtime routine can improve sleep quality.</p>',
                    'content_zh': '<p>睡眠在心理健康中起着至关重要的作用。不良睡眠可能导致情绪障碍、焦虑和认知问题，而良好睡眠支持情绪调节和心理清晰。</p><p>成年人每晚应该争取7-9小时的优质睡眠。建立一致的睡眠时间表和创建放松的睡前程序可以改善睡眠质量。</p>',
                    'author': 'Dr. Emily Watson',
                },
                {
                    'title_en': 'Recognizing and Managing Depression',
                    'title_zh': '识别和管理抑郁症',
                    'summary_en': 'Understanding the signs of depression and effective treatment approaches.',
                    'summary_zh': '了解抑郁症的迹象和有效的治疗方法。',
                    'content_en': '<p>Depression is more than just feeling sad; it\'s a persistent mood disorder that affects how you feel, think, and handle daily activities. Common symptoms include loss of interest, fatigue, and changes in appetite or sleep.</p><p>Effective treatments include psychotherapy, medication, lifestyle changes like regular exercise, and building strong social connections. Seeking professional help is crucial for recovery.</p>',
                    'content_zh': '<p>抑郁症不仅仅是感到悲伤；它是一种持续的情绪障碍，影响您的感受、思考和处理日常活动。常见症状包括失去兴趣、疲劳以及食欲或睡眠的变化。</p><p>有效的治疗方法包括心理治疗、药物、定期锻炼等生活方式改变，以及建立牢固的社会联系。寻求专业帮助对康复至关重要。</p>',
                    'author': 'Dr. Robert Taylor',
                },
                {
                    'title_en': 'The Power of Positive Thinking',
                    'title_zh': '积极思维的力量',
                    'summary_en': 'How positive thinking can improve your mental health and life outcomes.',
                    'summary_zh': '积极思维如何改善您的心理健康和生活结果。',
                    'content_en': '<p>Positive thinking doesn\'t mean ignoring problems, but rather approaching them with a positive and productive mindset. Research shows that optimism can improve stress management, immune function, and overall well-being.</p><p>Practicing gratitude, challenging negative thoughts, and surrounding yourself with positive people can help cultivate a more optimistic outlook.</p>',
                    'content_zh': '<p>积极思维并不意味着忽视问题，而是以积极和富有成效的心态处理它们。研究表明，乐观可以改善压力管理、免疫功能和整体福祉。</p><p>练习感恩，挑战消极思想，并让自己周围充满积极的人，可以帮助培养更乐观的前景。</p>',
                    'author': 'Dr. Jennifer Lee',
                },
                {
                    'title_en': 'Managing Work-Related Stress',
                    'title_zh': '管理工作相关压力',
                    'summary_en': 'Strategies for reducing and coping with workplace stress.',
                    'summary_zh': '减少和应对工作场所压力的策略。',
                    'content_en': '<p>Work-related stress is a common issue that can affect both mental and physical health. Common sources include heavy workload, tight deadlines, and difficult relationships with colleagues.</p><p>Effective management strategies include setting clear boundaries, practicing time management, taking regular breaks, and developing healthy coping mechanisms outside of work.</p>',
                    'content_zh': '<p>工作相关压力是一个常见问题，可能影响身心健康。常见来源包括繁重的工作量、紧迫的截止日期和与同事的困难关系。</p><p>有效的管理策略包括设定明确的界限、练习时间管理、定期休息，以及在工作之外发展健康的应对机制。</p>',
                    'author': 'Dr. Michael Brown',
                },
                {
                    'title_en': 'The Benefits of Journaling for Mental Health',
                    'title_zh': '写日记对心理健康的好处',
                    'summary_en': 'How regular journaling can support emotional processing and mental well-being.',
                    'summary_zh': '定期写日记如何支持情绪处理和心理健康。',
                    'content_en': '<p>Journaling is a powerful tool for mental health that can help you process emotions, reduce stress, and gain self-awareness. It provides a safe space to express thoughts and feelings without judgment.</p><p>Research suggests that regular journaling can strengthen immune cells, decrease symptoms of asthma and arthritis, and improve overall mental health.</p>',
                    'content_zh': '<p>写日记是心理健康的强大工具，可以帮助您处理情绪、减轻压力和增强自我意识。它提供了一个安全的空间来表达思想和感受而不受评判。</p><p>研究表明，定期写日记可以增强免疫细胞，减少哮喘和关节炎的症状，并改善整体心理健康。</p>',
                    'author': 'Dr. Amanda White',
                },
                {
                    'title_en': 'Social Connections and Mental Health',
                    'title_zh': '社交联系与心理健康',
                    'summary_en': 'The importance of relationships for psychological well-being.',
                    'summary_zh': '关系对心理健康的重要性。',
                    'content_en': '<p>Strong social connections are fundamental to mental health. Quality relationships provide emotional support, reduce stress, and contribute to a sense of belonging and purpose.</p><p>Research shows that people with strong social connections have better mental health, are more resilient to stress, and even live longer. Nurturing these relationships should be a priority for everyone.</p>',
                    'content_zh': '<p>牢固的社交联系对心理健康至关重要。良好的关系提供情感支持，减轻压力，并有助于归属感和目标感。</p><p>研究表明，拥有强大社交联系的人心理健康更好，对压力更有韧性，甚至寿命更长。培育这些关系应该是每个人的优先事项。</p>',
                    'author': 'Dr. David Johnson',
                },
            ],
            4: [  # 疾病预防
                {
                    'title_en': 'Preventing Heart Disease: Lifestyle Strategies',
                    'title_zh': '预防心脏病：生活方式策略',
                    'summary_en': 'Evidence-based approaches to reduce your risk of heart disease.',
                    'summary_zh': '基于证据的方法来降低您患心脏病的风险。',
                    'content_en': '<p>Heart disease is the leading cause of death globally, but it\'s largely preventable through lifestyle modifications. Key strategies include maintaining a healthy weight, regular exercise, and a balanced diet.</p><p>Quitting smoking, limiting alcohol consumption, managing stress, and getting regular check-ups are also crucial for heart disease prevention.</p>',
                    'content_zh': '<p>心脏病是全球主要的死亡原因，但通过生活方式修改在很大程度上是可以预防的。关键策略包括保持健康体重、定期锻炼和均衡饮食。</p><p>戒烟、限制酒精消费、管理压力和定期检查对心脏病预防也至关重要。</p>',
                    'author': 'Dr. Richard Anderson',
                },
                {
                    'title_en': 'Diabetes Prevention: Understanding Risk Factors',
                    'title_zh': '糖尿病预防：了解风险因素',
                    'summary_en': 'How to identify and reduce your risk of developing type 2 diabetes.',
                    'summary_zh': '如何识别和降低您患2型糖尿病的风险。',
                    'content_en': '<p>Type 2 diabetes is largely preventable through lifestyle changes. Key risk factors include excess body weight, physical inactivity, and poor diet.</p><p>Prevention strategies include maintaining a healthy weight, regular physical activity, balanced nutrition, and regular health screenings to monitor blood glucose levels.</p>',
                    'content_zh': '<p>2型糖尿病在很大程度上可以通过生活方式改变来预防。关键风险因素包括体重过重、缺乏体育活动和不良饮食。</p><p>预防策略包括保持健康体重、定期体育活动、均衡营养和定期健康筛查以监测血糖水平。</p>',
                    'author': 'Dr. Susan Martinez',
                },
                {
                    'title_en': 'Cancer Prevention: Evidence-Based Strategies',
                    'title_zh': '癌症预防：基于证据的策略',
                    'summary_en': 'Lifestyle approaches that can reduce your cancer risk.',
                    'summary_zh': '可以降低您癌症风险的生活方式方法。',
                    'content_en': '<p>While not all cancers are preventable, research suggests that up to 40% of cancer cases could be prevented through lifestyle modifications.</p><p>Key prevention strategies include avoiding tobacco, limiting alcohol consumption, maintaining a healthy weight, eating a plant-rich diet, and protecting against UV radiation.</p>',
                    'content_zh': '<p>虽然并非所有癌症都可以预防，但研究表明，通过生活方式修改可以预防高达40%的癌症病例。</p><p>关键预防策略包括避免烟草、限制酒精消费、保持健康体重、吃富含植物的饮食，以及防护紫外线辐射。</p>',
                    'author': 'Dr. James Wilson',
                },
                {
                    'title_en': 'Vaccination: Your Best Defense Against Infectious Diseases',
                    'title_zh': '疫苗接种：对抗传染病的最佳防御',
                    'summary_en': 'Understanding the importance of vaccines for disease prevention.',
                    'summary_zh': '了解疫苗对疾病预防的重要性。',
                    'content_en': '<p>Vaccines are one of the most effective public health interventions, preventing millions of deaths each year. They work by preparing your immune system to fight off infections.</p><p>Staying up-to-date with recommended vaccines, including annual flu shots and COVID-19 boosters, is crucial for both individual and community health.</p>',
                    'content_zh': '<p>疫苗是最有效的公共卫生干预措施之一，每年预防数百万死亡。它们通过准备您的免疫系统对抗感染来工作。</p><p>跟上推荐的疫苗，包括年度流感注射和COVID-19加强针，对个人和社区健康都至关重要。</p>',
                    'author': 'Dr. Lisa Thompson',
                },
                {
                    'title_en': 'The Role of Regular Health Screenings',
                    'title_zh': '定期健康筛查的作用',
                    'summary_en': 'Why preventive health screenings are essential for early disease detection.',
                    'summary_zh': '为什么预防性健康筛查对早期疾病检测至关重要。',
                    'content_en': '<p>Regular health screenings can detect diseases in their early stages when they\'re most treatable. The specific screenings you need depend on your age, gender, and risk factors.</p><p>Common screenings include blood pressure checks, cholesterol tests, cancer screenings, and diabetes screenings. Consult with your healthcare provider about which screenings are right for you.</p>',
                    'content_zh': '<p>定期健康筛查可以在疾病最可治疗的早期阶段检测它们。您需要的具体筛查取决于您的年龄、性别和风险因素。</p><p>常见筛查包括血压检查、胆固醇测试、癌症筛查和糖尿病筛查。咨询您的医疗保健提供者哪些筛查适合您。</p>',
                    'author': 'Dr. Michael Davis',
                },
                {
                    'title_en': 'Building a Strong Immune System',
                    'title_zh': '建立强大的免疫系统',
                    'summary_en': 'Lifestyle strategies to support optimal immune function.',
                    'summary_zh': '支持最佳免疫功能的生活方式策略。',
                    'content_en': '<p>A strong immune system is your body\'s defense against infections and diseases. While genetics play a role, lifestyle factors significantly impact immune function.</p><p>Key strategies include eating a nutrient-rich diet, getting adequate sleep, managing stress, exercising regularly, and avoiding harmful habits like smoking.</p>',
                    'content_zh': '<p>强大的免疫系统是您的身体对抗感染和疾病的防御。虽然遗传学起作用，但生活方式因素显著影响免疫功能。</p><p>关键策略包括吃营养丰富的饮食、获得充足的睡眠、管理压力、定期锻炼，以及避免吸烟等有害习惯。</p>',
                    'author': 'Dr. Emily Brown',
                },
                {
                    'title_en': 'Preventing Osteoporosis: Bone Health Strategies',
                    'title_zh': '预防骨质疏松症：骨骼健康策略',
                    'summary_en': 'How to maintain strong bones throughout your life.',
                    'summary_zh': '如何在一生中保持强壮的骨骼。',
                    'content_en': '<p>Osteoporosis is a condition characterized by weak and brittle bones, increasing the risk of fractures. Prevention should start early in life and continue throughout.</p><p>Key strategies include adequate calcium and vitamin D intake, regular weight-bearing exercise, avoiding smoking and excessive alcohol, and maintaining a healthy body weight.</p>',
                    'content_zh': '<p>骨质疏松症是一种以骨骼脆弱和易碎为特征的状况，增加骨折风险。预防应在生命早期开始并持续进行。</p><p>关键策略包括充足的钙和维生素D摄入、定期负重锻炼、避免吸烟和过量酒精，以及保持健康体重。</p>',
                    'author': 'Dr. Robert Johnson',
                },
                {
                    'title_en': 'Mental Health and Chronic Disease Prevention',
                    'title_zh': '心理健康与慢性病预防',
                    'summary_en': 'The connection between mental well-being and physical health outcomes.',
                    'summary_zh': '心理健康与身体健康结果之间的联系。',
                    'content_en': '<p>Research increasingly shows that mental health significantly impacts physical health outcomes. Chronic stress, depression, and anxiety can contribute to various physical conditions.</p><p>Prioritizing mental health through stress management, social connections, and seeking help when needed can reduce your risk of developing chronic diseases.</p>',
                    'content_zh': '<p>研究越来越多地表明，心理健康显著影响身体健康结果。慢性压力、抑郁和焦虑可能导致各种身体状况。</p><p>通过压力管理、社交联系和在需要时寻求帮助来优先考虑心理健康，可以降低您患慢性疾病的风险。</p>',
                    'author': 'Dr. Jennifer Lee',
                },
                {
                    'title_en': 'Environmental Health: Reducing Toxin Exposure',
                    'title_zh': '环境健康：减少毒素暴露',
                    'summary_en': 'How to minimize your exposure to environmental toxins for better health.',
                    'summary_zh': '如何最小化您对环境毒素的暴露以获得更好的健康。',
                    'content_en': '<p>We\'re exposed to numerous environmental toxins in our daily lives, from air pollution to chemicals in household products. Reducing exposure can improve health outcomes.</p><p>Strategies include choosing organic foods when possible, using natural cleaning products, ensuring good indoor air quality, and being mindful of water quality.</p>',
                    'content_zh': '<p>在我们的日常生活中，我们暴露于许多环境毒素，从空气污染到家用产品中的化学品。减少暴露可以改善健康结果。</p><p>策略包括尽可能选择有机食品，使用天然清洁产品，确保良好的室内空气质量，并注意水质。</p>',
                    'author': 'Dr. William Green',
                },
            ],
            5: [  # 健康科技
                {
                    'title_en': 'Wearable Technology for Health Monitoring',
                    'title_zh': '用于健康监测的可穿戴技术',
                    'summary_en': 'How wearable devices are revolutionizing personal health tracking.',
                    'summary_zh': '可穿戴设备如何革命性地改变个人健康追踪。',
                    'content_en': '<p>Wearable technology has transformed how we monitor our health, from fitness trackers to smartwatches with ECG capabilities. These devices provide real-time data about our physical activity, sleep patterns, and vital signs.</p><p>Advanced features now include heart rate variability monitoring, blood oxygen tracking, and even fall detection. This technology empowers individuals to take a more proactive approach to their health.</p>',
                    'content_zh': '<p>可穿戴技术改变了我们监测健康的方式，从健身追踪器到具有ECG功能的智能手表。这些设备提供有关我们身体活动、睡眠模式和生命体征的实时数据。</p><p>高级功能现在包括心率变异性监测、血氧追踪，甚至跌倒检测。这项技术使个人能够采取更主动的健康方法。</p>',
                    'author': 'Dr. Alex Chen',
                },
                {
                    'title_en': 'Telemedicine: The Future of Healthcare',
                    'title_zh': '远程医疗：医疗保健的未来',
                    'summary_en': 'How virtual healthcare is transforming patient access to medical services.',
                    'summary_zh': '虚拟医疗如何改变患者获得医疗服务的方式。',
                    'content_en': '<p>Telemedicine has emerged as a game-changer in healthcare delivery, allowing patients to consult with healthcare providers remotely. This technology has proven especially valuable during the COVID-19 pandemic.</p><p>Benefits include increased access to specialists, reduced travel time and costs, and the ability to receive care from the comfort of your home. As technology advances, telemedicine capabilities continue to expand.</p>',
                    'content_zh': '<p>远程医疗已成为医疗保健服务的游戏规则改变者，允许患者远程与医疗保健提供者咨询。这项技术在COVID-19大流行期间证明特别有价值。</p><p>好处包括增加获得专家的机会，减少旅行时间和成本，以及能够在家中获得护理。随着技术的进步，远程医疗能力不断扩大。</p>',
                    'author': 'Dr. Sarah Johnson',
                },
                {
                    'title_en': 'AI in Medical Diagnosis: Opportunities and Challenges',
                    'title_zh': 'AI在医学诊断中的机遇与挑战',
                    'summary_en': 'Exploring how artificial intelligence is transforming medical diagnostics.',
                    'summary_zh': '探索人工智能如何改变医学诊断。',
                    'content_en': '<p>Artificial intelligence is revolutionizing medical diagnosis by analyzing complex medical data with speed and accuracy that surpasses human capabilities in some cases.</p><p>AI applications include radiology image analysis, pathology slide interpretation, and predicting disease risk based on patient data. However, challenges remain regarding data privacy, algorithm bias, and the need for human oversight.</p>',
                    'content_zh': '<p>人工智能通过以在某些情况下超越人类能力的速度和准确性分析复杂的医疗数据，正在革命性地改变医学诊断。</p><p>AI应用包括放射学图像分析、病理切片解释和基于患者数据预测疾病风险。然而，在数据隐私、算法偏见和需要人类监督方面仍然存在挑战。</p>',
                    'author': 'Dr. Michael Brown',
                },
                {
                    'title_en': 'Health Apps: Tools for Better Self-Management',
                    'title_zh': '健康应用：更好自我管理的工具',
                    'summary_en': 'How mobile applications are supporting personal health and wellness.',
                    'summary_zh': '移动应用如何支持个人健康和福祉。',
                    'content_en': '<p>Health apps have become powerful tools for managing personal health, from medication reminders to symptom trackers and mental wellness support.</p><p>These apps can help users monitor chronic conditions, maintain healthy habits, and communicate with healthcare providers. The key is choosing evidence-based apps that protect your privacy and data.</p>',
                    'content_zh': '<p>健康应用已成为管理个人健康的强大工具，从药物提醒到症状追踪器和心理健康支持。</p><p>这些应用可以帮助用户监测慢性疾病，保持健康习惯，并与医疗保健提供者沟通。关键是选择基于证据的应用程序，保护您的隐私和数据。</p>',
                    'author': 'Dr. Emily Davis',
                },
                {
                    'title_en': 'Genetic Testing: Personalized Medicine Insights',
                    'title_zh': '基因检测：个性化医学见解',
                    'summary_en': 'Understanding how genetic testing is shaping personalized healthcare.',
                    'summary_zh': '了解基因检测如何塑造个性化医疗保健。',
                    'content_en': '<p>Genetic testing offers insights into your genetic predisposition for certain health conditions, allowing for more personalized approaches to prevention and treatment.</p><p>Applications include identifying inherited disease risks, optimizing medication choices based on genetic profiles, and understanding ancestry-related health factors. However, genetic information should be interpreted with professional guidance.</p>',
                    'content_zh': '<p>基因测试提供了对某些健康状况的遗传倾向的见解，允许更个性化的预防和治疗方法。</p><p>应用包括识别遗传疾病风险，基于遗传档案优化药物选择，以及了解与血统相关的健康因素。然而，基因信息应在专业指导下解释。</p>',
                    'author': 'Dr. Lisa Wang',
                },
                {
                    'title_en': '3D Printing in Medicine: Revolutionary Applications',
                    'title_zh': '医学中的3D打印：革命性应用',
                    'summary_en': 'How 3D printing technology is transforming medical treatments and devices.',
                    'summary_zh': '3D打印技术如何改变医疗治疗和设备。',
                    'content_en': '<p>3D printing has opened up new possibilities in medicine, from custom prosthetics to surgical planning models and even bioprinting of tissues.</p><p>Applications include creating patient-specific implants, surgical instruments, and pharmaceutical formulations. This technology enables more personalized and precise medical interventions.</p>',
                    'content_zh': '<p>3D打印在医学中开辟了新的可能性，从定制假肢到手术规划模型，甚至组织的生物打印。</p><p>应用包括创建患者特定的植入物、手术器械和药物配方。这项技术使更个性化和精确的医疗干预成为可能。</p>',
                    'author': 'Dr. Robert Taylor',
                },
                {
                    'title_en': 'Robotics in Surgery: Precision and Minimally Invasive Care',
                    'title_zh': '手术中的机器人技术：精准和微创护理',
                    'summary_en': 'How robotic systems are enhancing surgical precision and patient outcomes.',
                    'summary_zh': '机器人系统如何增强手术精度和患者结果。',
                    'content_en': '<p>Robotic surgery systems allow surgeons to perform complex procedures with enhanced precision, flexibility, and control compared to traditional techniques.</p><p>Benefits include smaller incisions, reduced blood loss, faster recovery times, and the ability to perform surgery remotely. As technology advances, robotic applications in medicine continue to expand.</p>',
                    'content_zh': '<p>与传统技术相比，机器人手术系统允许外科医生以增强的精度、灵活性和控制执行复杂程序。</p><p>好处包括较小的切口、减少失血、更快的恢复时间，以及远程执行手术的能力。随着技术的进步，机器人在医学中的应用不断扩大。</p>',
                    'author': 'Dr. James Anderson',
                },
                {
                    'title_en': 'Blockchain in Healthcare: Securing Medical Records',
                    'title_zh': '医疗保健中的区块链：保护医疗记录',
                    'summary_en': 'How blockchain technology is improving health data security and interoperability.',
                    'summary_zh': '区块链技术如何改善健康数据安全性和互操作性。',
                    'content_en': '<p>Blockchain technology offers a secure way to store and share medical records, giving patients more control over their health information.</p><p>Benefits include enhanced data security, improved interoperability between healthcare systems, and the potential to streamline insurance claims and medical research data sharing.</p>',
                    'content_zh': '<p>区块链技术提供了一种安全的方式来存储和共享医疗记录，让患者更好地控制他们的健康信息。</p><p>好处包括增强的数据安全性、医疗保健系统之间改进的互操作性，以及简化保险索赔和医疗研究数据共享的潜力。</p>',
                    'author': 'Dr. Michelle Lee',
                },
                {
                    'title_en': 'Virtual Reality in Medical Training and Therapy',
                    'title_zh': '虚拟现实在医疗培训和治疗中的应用',
                    'summary_en': 'How VR technology is transforming medical education and patient treatment.',
                    'summary_zh': 'VR技术如何改变医学教育和患者治疗。',
                    'content_en': '<p>Virtual reality is finding applications in both medical training and patient therapy. For training, it provides realistic simulations for surgical practice and emergency response.</p><p>In therapy, VR is used for pain management, exposure therapy for phobias, rehabilitation exercises, and even surgical planning. This immersive technology offers new possibilities for both education and treatment.</p>',
                    'content_zh': '<p>虚拟现实在医疗培训和患者治疗中都找到了应用。对于培训，它为外科实践和应急响应提供逼真的模拟。</p><p>在治疗中，VR用于疼痛管理、恐惧症暴露疗法、康复练习，甚至手术规划。这种沉浸式技术为教育和治疗提供了新的可能性。</p>',
                    'author': 'Dr. David Kim',
                },
            ]
        }
        
        # 为每个分类添加文章
        total_added = 0
        for category in categories:
            category_id = category.id
            current_count = Article.query.filter_by(category_id=category_id).count()
            
            print(f"\n处理分类 {category_id} - {category.name_zh}: 当前有 {current_count} 篇文章")
            
            if category_id in articles_data:
                articles_to_add = articles_data[category_id]
                print(f"准备添加 {len(articles_to_add)} 篇文章")
                
                for i, article_data in enumerate(articles_to_add):
                    # 创建文章
                    article = Article(
                        title_en=article_data['title_en'],
                        title_zh=article_data['title_zh'],
                        summary_en=article_data['summary_en'],
                        summary_zh=article_data['summary_zh'],
                        content_en=article_data['content_en'],
                        content_zh=article_data['content_zh'],
                        category_id=category_id,
                        author=article_data['author'],
                        publish_date=datetime.now() - timedelta(days=random.randint(1, 30)),
                        view_count=random.randint(100, 5000),
                        cover_image=f"https://images.unsplash.com/photo-{random.randint(1000000000, 9999999999)}?w=800&h=400&fit=crop"
                    )
                    
                    db.session.add(article)
                    total_added += 1
                
                print(f"已为分类 {category.name_zh} 添加了 {len(articles_to_add)} 篇文章")
        
        # 提交所有更改
        db.session.commit()
        
        print(f"\n=== 完成 ===")
        print(f"总共添加了 {total_added} 篇文章")
        
        # 再次检查每个分类的文章数量
        print("\n=== 更新后的分类文章数量 ===")
        for category in categories:
            article_count = Article.query.filter_by(category_id=category.id).count()
            print(f"分类 {category.id} - {category.name_zh} ({category.name_en}): {article_count} 篇文章")

if __name__ == '__main__':
    add_more_articles()