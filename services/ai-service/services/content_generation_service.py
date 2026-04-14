import os
import logging
import json
import re
import requests
from typing import Dict, Optional
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from config import Config
from prompts import (
    SYSTEM_PROMPT,
    ARTICLE_REWRITE_PROMPT,
    CONTENT_GENERATION_PROMPT,
    STEP1_OUTLINE_PROMPT,
    STEP2_CONTENT_PROMPT,
    STEP3_TRANSLATION_PROMPT
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def extract_json_from_response(response_text: str) -> str:
    """从模型响应中提取JSON内容"""
    # 尝试直接解析
    try:
        json.loads(response_text)
        return response_text
    except json.JSONDecodeError:
        pass
    
    # 尝试提取JSON代码块
    json_pattern = r'```(?:json)?\s*([\s\S]*?)```'
    matches = re.findall(json_pattern, response_text)
    if matches:
        for match in matches:
            try:
                json.loads(match.strip())
                return match.strip()
            except json.JSONDecodeError:
                continue
    
    # 尝试提取花括号包裹的内容
    brace_pattern = r'\{[\s\S]*\}'
    matches = re.findall(brace_pattern, response_text)
    if matches:
        # 找最长的一个（最可能是完整的JSON）
        for match in sorted(matches, key=len, reverse=True):
            try:
                json.loads(match)
                return match
            except json.JSONDecodeError:
                continue
    
    return response_text


class ContentGenerationService:
    def __init__(self):
        self.config = Config()
        self.base_url = self.config.OLLAMA_BASE_URL
        self.base_url_alt = self.config.OLLAMA_BASE_URL_ALT
        self.model = self.config.OLLAMA_MODEL
        self.system_prompt = SYSTEM_PROMPT
        logger.info(f"Content generation service initialized with model: {self.model}")
    
    def _call_ollama(self, prompt: str, system_prompt: str = None, max_tokens: int = 2000) -> Dict:
        try:
            # 取消代理设置
            import os
            if 'http_proxy' in os.environ:
                del os.environ['http_proxy']
            if 'https_proxy' in os.environ:
                del os.environ['https_proxy']
            if 'HTTP_PROXY' in os.environ:
                del os.environ['HTTP_PROXY']
            if 'HTTPS_PROXY' in os.environ:
                del os.environ['HTTPS_PROXY']
            
            url = f"{self.base_url}/api/generate"
            data = {
                "model": self.model,
                "prompt": prompt,
                "stream": False,
                "options": {
                    "num_predict": max_tokens,
                    "temperature": 0.7,
                    "top_p": 0.9
                }
            }
            
            if system_prompt:
                data["system"] = system_prompt
            
            response = requests.post(url, json=data, timeout=300)
            
            if response.status_code != 200:
                logger.warning(f"Primary endpoint failed, trying alternative: {response.status_code}")
                url = f"{self.base_url_alt}/api/generate"
                response = requests.post(url, json=data, timeout=300)
            
            if response.status_code == 200:
                result = response.json()
                return {
                    'success': True,
                    'content': result.get('response', ''),
                    'tokens_used': result.get('eval_count', 0)
                }
            else:
                return {
                    'success': False,
                    'error': f'API call failed with status {response.status_code}'
                }
        except Exception as e:
            logger.error(f"Ollama API call error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def generate(
        self,
        prompt: str,
        context: Optional[Dict] = None,
        max_tokens: int = 2000
    ) -> Dict:
        try:
            full_prompt = prompt
            
            if context:
                context_info = f"\n\n背景信息：\n{json.dumps(context, ensure_ascii=False, indent=2)}"
                full_prompt += context_info
            
            return self._call_ollama(full_prompt, self.system_prompt, max_tokens)
        except Exception as e:
            logger.error(f"Content generation error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def rewrite_article(
        self,
        title: str,
        content: str,
        summary: str = '',
        lang: str = 'zh'
    ) -> Dict:
        try:
            prompt = ARTICLE_REWRITE_PROMPT.format(
                title=title,
                summary=summary,
                content=content[:3000]
            )
            
            result = self._call_ollama(prompt, self.system_prompt, max_tokens=3000)
            
            if not result['success']:
                return result
            
            try:
                # 提取JSON内容
                json_content = extract_json_from_response(result['content'])
                rewrite_data = json.loads(json_content)
                return {
                    'success': True,
                    'rewritten_title': rewrite_data.get('title', title),
                    'rewritten_summary': rewrite_data.get('summary', summary),
                    'rewritten_content': rewrite_data.get('content', content),
                    'tokens_used': result.get('tokens_used', 0)
                }
            except json.JSONDecodeError as e:
                logger.warning(f"JSON parse error in rewrite: {e}")
                # 如果JSON解析失败，返回原始内容
                return {
                    'success': True,
                    'rewritten_title': title,
                    'rewritten_summary': summary,
                    'rewritten_content': result.get('content', content) or content,
                    'tokens_used': result.get('tokens_used', 0)
                }
        except Exception as e:
            logger.error(f"Article rewrite error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def generate_summary(self, content: str, max_length: int = 150) -> Dict:
        try:
            prompt = f"""请为以下文章生成一个简洁的摘要，字数控制在{max_length}字以内。

文章内容：
{content[:2000]}

要求：
1. 概括文章的核心内容
2. 突出关键信息
3. 语言简洁明了
4. 字数严格控制在{max_length}字以内"""
            
            result = self._call_ollama(prompt, self.system_prompt, max_tokens=200)
            
            if result['success']:
                result['summary'] = result.pop('content')
            
            return result
        except Exception as e:
            logger.error(f"Summary generation error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def generate_with_chain_of_thought(
        self,
        topic: str,
        audience: str = '一般读者',
        language: str = 'zh',
        style: str = 'professional'
    ) -> Dict:
        try:
            logger.info(f"Starting Chain-of-Thought generation for topic: {topic}")
            
            result = {
                'success': False,
                'steps': {},
                'final_content': {}
            }
            
            step1_result = self._step1_generate_outline(topic, audience, language, style)
            if not step1_result['success']:
                return {
                    'success': False,
                    'error': f'Step 1 failed: {step1_result.get("error")}'
                }
            
            result['steps']['step1_outline'] = step1_result
            
            best_title = step1_result['titles'][0]['title']
            outline_json = json.dumps(step1_result['outline'], ensure_ascii=False)
            primary_keywords = ', '.join(step1_result['primary_keywords'])
            long_tail_keywords = ', '.join([k['keyword'] for k in step1_result['long_tail_keywords']])
            
            step2_result = self._step2_generate_content(
                best_title, outline_json, primary_keywords, long_tail_keywords
            )
            if not step2_result['success']:
                return {
                    'success': False,
                    'error': f'Step 2 failed: {step2_result.get("error")}'
                }
            
            result['steps']['step2_content'] = step2_result
            
            step3_result = self._step3_translate_and_polish(step2_result['content'])
            if not step3_result['success']:
                return {
                    'success': False,
                    'error': f'Step 3 failed: {step3_result.get("error")}'
                }
            
            result['steps']['step3_translation'] = step3_result
            
            result['success'] = True
            result['final_content'] = {
                'title': best_title,
                'outline': step1_result['outline'],
                'primary_keywords': step1_result['primary_keywords'],
                'long_tail_keywords': step1_result['long_tail_keywords'],
                'content_zh': step3_result['zh_version']['content'],
                'content_en': step3_result['en_version']['content'],
                'summary': step2_result['summary'],
                'tags': step2_result['tags'],
                'key_points': step2_result['key_points'],
                'schema_org': step1_result['schema_org'],
                'word_count': step2_result['word_count']
            }
            
            logger.info(f"Chain-of-Thought generation completed successfully")
            return result
            
        except Exception as e:
            logger.error(f"Chain-of-Thought generation error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def _step1_generate_outline(
        self,
        topic: str,
        audience: str,
        language: str,
        style: str
    ) -> Dict:
        try:
            prompt = STEP1_OUTLINE_PROMPT.format(
                topic=topic,
                audience=audience,
                language=language,
                style=style
            )
            
            result = self._call_ollama(prompt, self.system_prompt, max_tokens=2000)
            
            if not result['success']:
                return result
            
            try:
                # 提取JSON内容
                json_content = extract_json_from_response(result['content'])
                outline_data = json.loads(json_content)
                return {
                    'success': True,
                    'titles': outline_data.get('titles', []),
                    'primary_keywords': outline_data.get('primary_keywords', []),
                    'long_tail_keywords': outline_data.get('long_tail_keywords', []),
                    'outline': outline_data.get('outline', []),
                    'schema_org': outline_data.get('schema_org', {})
                }
            except json.JSONDecodeError as e:
                logger.error(f"Failed to parse Step 1 JSON: {e}")
                logger.error(f"Response content: {result['content'][:500]}")
                return {
                    'success': False,
                    'error': f'Failed to parse outline JSON: {str(e)}'
                }
        except Exception as e:
            logger.error(f"Step 1 error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def _step2_generate_content(
        self,
        selected_title: str,
        outline_json: str,
        primary_keywords: str,
        long_tail_keywords: str
    ) -> Dict:
        try:
            prompt = STEP2_CONTENT_PROMPT.format(
                selected_title=selected_title,
                outline_json=outline_json,
                primary_keywords=primary_keywords,
                long_tail_keywords=long_tail_keywords
            )
            
            result = self._call_ollama(prompt, self.system_prompt, max_tokens=3000)
            
            if not result['success']:
                return result
            
            try:
                # 提取JSON内容
                json_content = extract_json_from_response(result['content'])
                content_data = json.loads(json_content)
                return {
                    'success': True,
                    'content': content_data.get('content', ''),
                    'word_count': content_data.get('word_count', 0),
                    'sections': content_data.get('sections', []),
                    'key_points': content_data.get('key_points', []),
                    'summary': content_data.get('summary', ''),
                    'tags': content_data.get('tags', [])
                }
            except json.JSONDecodeError as e:
                logger.error(f"Failed to parse Step 2 JSON: {e}")
                logger.error(f"Response content: {result['content'][:500]}")
                return {
                    'success': False,
                    'error': f'Failed to parse content JSON: {str(e)}'
                }
        except Exception as e:
            logger.error(f"Step 2 error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def _step3_translate_and_polish(self, content: str) -> Dict:
        try:
            prompt = STEP3_TRANSLATION_PROMPT.format(content=content)
            
            result = self._call_ollama(prompt, self.system_prompt, max_tokens=3000)
            
            if not result['success']:
                return result
            
            try:
                # 提取JSON内容
                json_content = extract_json_from_response(result['content'])
                translation_data = json.loads(json_content)
                return {
                    'success': True,
                    'zh_version': translation_data.get('zh_version', {}),
                    'en_version': translation_data.get('en_version', {}),
                    'translation_notes': translation_data.get('translation_notes', []),
                    'quality_check': translation_data.get('quality_check', {})
                }
            except json.JSONDecodeError as e:
                logger.error(f"Failed to parse Step 3 JSON: {e}")
                logger.error(f"Response content: {result['content'][:500]}")
                return {
                    'success': False,
                    'error': f'Failed to parse translation JSON: {str(e)}'
                }
        except Exception as e:
            logger.error(f"Step 3 error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
