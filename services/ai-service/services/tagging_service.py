import os
import logging
from typing import Dict, List
from openai import OpenAI

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class TaggingService:
    def __init__(self):
        self.api_key = os.getenv('OPENAI_API_KEY')
        self.client = None
        
        if self.api_key:
            self.client = OpenAI(api_key=self.api_key)
            logger.info("Tagging service initialized")
        else:
            logger.warning("OpenAI API key not configured")
    
    def generate_tags(self, content: str, title: str = '') -> Dict:
        try:
            if not self.client:
                return {
                    'success': False,
                    'error': 'Tagging service not available'
                }
            
            prompt = f"""请为以下健康资讯文章生成标签。

标题：{title}
内容：{content[:2000]}

请按以下JSON格式返回结果：
{{
    "tags": ["标签1", "标签2", "标签3"],
    "category": "主要分类",
    "keywords": ["关键词1", "关键词2", "关键词3"],
    "entities": [
        {{"type": "疾病", "name": "糖尿病"}},
        {{"type": "症状", "name": "口渴"}},
        {{"type": "治疗方法", "name": "胰岛素"}}
    ]
}}

要求：
1. 生成5-8个相关标签
2. 确定文章的主要分类（如：营养健康、运动健身、心理健康等）
3. 提取3-5个核心关键词
4. 识别文章中的实体（疾病、症状、治疗方法、食物、运动等）
5. 标签要准确、简洁、有代表性"""
            
            response = self.client.chat.completions.create(
                model='gpt-4o',
                messages=[
                    {'role': 'system', 'content': '你是一个专业的健康资讯标签生成专家，擅长从文章中提取关键信息和实体。'},
                    {'role': 'user', 'content': prompt}
                ],
                temperature=0.3,
                response_format={'type': 'json_object'},
                max_tokens=1000
            )
            
            import json
            tag_data = json.loads(response.choices[0].message.content.strip())
            
            return {
                'success': True,
                'tags': tag_data.get('tags', []),
                'category': tag_data.get('category', ''),
                'keywords': tag_data.get('keywords', []),
                'entities': tag_data.get('entities', []),
                'tokens_used': response.usage.total_tokens
            }
        except Exception as e:
            logger.error(f"Tag generation error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def extract_entities(self, content: str) -> Dict:
        try:
            if not self.client:
                return {
                    'success': False,
                    'error': 'Tagging service not available'
                }
            
            prompt = f"""请从以下健康资讯内容中提取实体。

内容：{content[:2000]}

请按以下JSON格式返回结果：
{{
    "diseases": ["疾病1", "疾病2"],
    "symptoms": ["症状1", "症状2"],
    "treatments": ["治疗方法1", "治疗方法2"],
    "foods": ["食物1", "食物2"],
    "exercises": ["运动1", "运动2"],
    "supplements": ["补充剂1", "补充剂2"],
    "body_parts": ["身体部位1", "身体部位2"]
}}

要求：
1. 准确识别各类实体
2. 使用标准的医学术语
3. 避免重复
4. 只提取明确提到的实体"""
            
            response = self.client.chat.completions.create(
                model='gpt-4o',
                messages=[
                    {'role': 'system', 'content': '你是一个专业的医学实体识别专家。'},
                    {'role': 'user', 'content': prompt}
                ],
                temperature=0.2,
                response_format={'type': 'json_object'},
                max_tokens=1000
            )
            
            import json
            entities = json.loads(response.choices[0].message.content.strip())
            
            return {
                'success': True,
                'entities': entities,
                'tokens_used': response.usage.total_tokens
            }
        except Exception as e:
            logger.error(f"Entity extraction error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
