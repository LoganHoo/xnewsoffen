export default {
  async processArticle(article: any) {
    const prompt = this.buildPrompt(article);
    
    try {
      const response = await this.callDeepSeek(prompt);
      return this.parseResponse(response);
    } catch (error) {
      strapi.log.error('AI processing failed:', error);
      throw new Error(`AI processing failed: ${error.message}`);
    }
  },

  buildPrompt(article: any) {
    const systemPrompt = strapi.config.get('ai.systemPrompt') || 
      '假如你是20年专业中英文互联网内容编辑，擅长健康领域，中英文领域，流量密码和互联网产品设计、运营、长尾词、SEO等。你的目标是获取自然流量，把握每一篇文章的编写和审稿。';

    return `
      ${systemPrompt}

      原始文章标题: ${article.title}
      原始文章内容: ${article.content}

      请生成以下内容，以 JSON 格式返回:
      {
        "summary": "文章摘要（100-200字）",
        "tags": ["标签1", "标签2", "标签3"],
        "keywords": ["关键词1", "关键词2", "关键词3"],
        "en_content": "英文版本内容"
      }
    `;
  },

  async callDeepSeek(prompt: string) {
    const endpoint = process.env.AI_ENDPOINT || 'http://aia.newoffen.com:11434/api/generate';
    const model = process.env.AI_MODEL || 'deepseek-r1:1.5b';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: model,
          prompt: prompt,
          stream: false
        })
      });

      if (!response.ok) {
        throw new Error(`AI API error: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      strapi.log.error('DeepSeek API call failed:', error);
      throw error;
    }
  },

  parseResponse(response: any) {
    try {
      if (response.response) {
        return JSON.parse(response.response);
      }
      throw new Error('Invalid AI response format');
    } catch (error) {
      strapi.log.error('Failed to parse AI response:', error);
      throw new Error(`Failed to parse AI response: ${error.message}`);
    }
  }
};
