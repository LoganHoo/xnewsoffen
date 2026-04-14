import os
import logging
import requests
from typing import Dict, Optional
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from config import Config
from prompts import TRANSLATION_PROMPT

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class TranslationService:
    def __init__(self):
        self.config = Config()
        self.base_url = self.config.OLLAMA_BASE_URL
        self.base_url_alt = self.config.OLLAMA_BASE_URL_ALT
        self.model = self.config.OLLAMA_MODEL
        logger.info(f"Translation service initialized with model: {self.model}")
    
    def _call_ollama(self, prompt: str, max_tokens: int = 4000) -> Dict:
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
                    "temperature": 0.3,
                    "top_p": 0.9
                }
            }
            
            response = requests.post(url, json=data, timeout=60)
            
            if response.status_code != 200:
                logger.warning(f"Primary endpoint failed, trying alternative: {response.status_code}")
                url = f"{self.base_url_alt}/api/generate"
                response = requests.post(url, json=data, timeout=60)
            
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
      
    def translate(
        self,
        content: str,
        source_lang: str = 'zh',
        target_lang: str = 'en',
        style: str = 'professional'
    ) -> Dict:
        try:
            prompt = TRANSLATION_PROMPT.format(
                source_lang=self._get_lang_name(source_lang),
                target_lang=self._get_lang_name(target_lang),
                content=content
            )
            
            result = self._call_ollama(prompt, max_tokens=4000)
            
            if result['success']:
                result['original_content'] = content
                result['translated_content'] = result.pop('content')
                result['source_lang'] = source_lang
                result['target_lang'] = target_lang
                result['style'] = style
            
            return result
        except Exception as e:
            logger.error(f"Translation error: {e}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def translate_batch(
        self,
        contents: list,
        source_lang: str = 'zh',
        target_lang: str = 'en',
        style: str = 'professional'
    ) -> Dict:
        results = []
        errors = []
        
        for i, content in enumerate(contents):
            result = self.translate(content, source_lang, target_lang, style)
            if result.get('success'):
                results.append({
                    'index': i,
                    'original': content,
                    'translated': result.get('translated_content')
                })
            else:
                errors.append({
                    'index': i,
                    'error': result.get('error')
                })
        
        return {
            'success': len(errors) == 0,
            'results': results,
            'errors': errors,
            'total': len(contents),
            'successful': len(results),
            'failed': len(errors)
        }
    
    def _get_lang_name(self, lang_code: str) -> str:
        lang_names = {
            'zh': '中文',
            'en': '英文',
            'ja': '日文',
            'ko': '韩文',
            'fr': '法文',
            'de': '德文',
            'es': '西班牙文',
            'pt': '葡萄牙文'
        }
        return lang_names.get(lang_code, lang_code)
