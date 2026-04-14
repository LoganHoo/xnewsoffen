import os
import logging
from typing import Dict, Optional
from openai import OpenAI

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class PlatformAdapterService:
    def __init__(self):
        self.api_key = os.getenv('OPENAI_API_KEY')
        self.client = None
        
        if self.api_key:
            self.client = OpenAI(api_key=self.api_key)
            logger.info("Platform adapter service initialized")
        else:
            logger.warning("OpenAI API key not configured")
    
    def adapt(
        self,
        content: str,
        platform: str,
        format_type: str = 'json'
    ) -> Dict:
        try:
            if not self.client:
                return {
                    'success': False,
                    'error': 'Platform adapter service not available'
                }
            
            platform_configs = {
                'linkedin': {
                    'style': '专业、深度、行业视角',
                    'format': '长文形式，使用要点列表',
                    'hashtags': True,
                    'emoji': False,
                    'length': '1500-3000字'
                },
                'instagram': {
                    'style': '视觉描述性、轻松、吸引眼球',
                    'format': '短文+图片描述',
                    'hashtags': True,
                    'emoji': True,
                    'length': '500-1000字'
                },
                'twitter': {
                    'style': '简洁、有力、易于传播',
                    'format': '短推文形式',
                    'hashtags': True,
                    'emoji': True,
                    'length': '280字以内'
                },
                'weibo': {
                    'style': '轻松、话题性强',
                    'format': '微博形式',
                    'hashtags': True,
                    'emoji': True,
                    'length': '500字以内'
                },
                'xiaohongshu': {
                    'style': '生活化、种草风',
                    'format': '小红书笔记形式',
                    'hashtags': True,
                    'emoji': True,
                    'length': '800-1500字'
                }
            }
            
            config = platform_configs.get(platform.lower())
            if not config:
                return {
                    'success': False,
                    'error': f'Unsupported platform: {platform}'
                }
            
            prompt = f"""请将以下健康资讯内容适配到{platform.upper()}平台。

原内容：
{content[:2000]}

平台要求：
- 风格：{config['style']}
- 格式：{config['format']}
- 长度：{config['length']}
- 添加标签：{'是' if config['hashtags'] else '否'}
- 使用表情符号：{'是' if config['emoji'] else '否'}

请按以下JSON格式返回结果：
{{
    "title": "适配后的标题",
    "content": "适配后的内容",
    "hashtags": ["标签1", "标签2", "标签3"],
    "call_to_action": "行动号召语"
}}

要求：
1. 严格遵守平台的风格和长度要求
2. 保持核心信息不变
3. 使内容更适合目标平台的用户
4. 生成相关的标签（3-5个）
5. 添加适当的行动号召"""
            
            response = self.client.chat.completions.create(
                model='gpt-4o',
                messages=[
                    {'role': 'system', 'content': '你是一个专业的社交媒体内容适配专家，擅长将内容适配到不同平台。'},
                    {'role': 'user', 'content': prompt}
                ],
                temperature=0.7,
                response_format={'type': 'json_object'},
                max_tokens=2000
            )
            
            import json
            adapted_data = json.loads(response.choices[0].message.content.strip())
            
            return {
                'success': True,
                'platform': platform,
                'title': adapted_data.get('title', ''),
                'content': adapted_data.get('content', ''),
                'hashtags': adapted_data.get('hashtags', []),
                'call_to_action': adapted_data.get('call_to_action', ''),
                'tokens_used': response.usage.total_tokens
            }
        except Exception as e:
            logger.error(f"Platform adaptation error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def adapt_batch(
        self,
        content: str,
        platforms: list
    ) -> Dict:
        results = []
        errors = []
        
        for platform in platforms:
            result = self.adapt(content, platform)
            if result.get('success'):
                results.append({
                    'platform': platform,
                    'title': result.get('title'),
                    'content': result.get('content'),
                    'hashtags': result.get('hashtags')
                })
            else:
                errors.append({
                    'platform': platform,
                    'error': result.get('error')
                })
        
        return {
            'success': len(errors) == 0,
            'results': results,
            'errors': errors,
            'total': len(platforms),
            'successful': len(results),
            'failed': len(errors)
        }
