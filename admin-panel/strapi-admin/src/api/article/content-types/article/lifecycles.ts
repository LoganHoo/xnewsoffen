export default {
  async beforeCreate(event) {
    const { data } = event.params;
    
    if (data.content && data.auto_ai_process !== false) {
      try {
        const aiResult = await strapi.service('api::article.ai').processArticle(data);
        
        data.summary = aiResult.summary;
        data.tags = aiResult.tags;
        data.seo_keywords = aiResult.keywords;
        data.english_version = aiResult.en_content;
        
        strapi.log.info('AI processing completed for article:', data.title);
      } catch (error) {
        strapi.log.error('AI processing failed, using fallback:', error);
        data.summary = data.summary || '';
        data.tags = data.tags || [];
        data.seo_keywords = data.seo_keywords || [];
      }
    }
  },

  async beforeUpdate(event) {
    const { data, where } = event.params;
    
    if (data.content && data.auto_ai_process !== false) {
      try {
        const existingArticle = await strapi.entityService.findOne(
          'api::article.article',
          where.id
        );
        
        const updatedArticle = { ...existingArticle, ...data };
        const aiResult = await strapi.service('api::article.ai').processArticle(updatedArticle);
        
        data.summary = aiResult.summary;
        data.tags = aiResult.tags;
        data.seo_keywords = aiResult.keywords;
        data.english_version = aiResult.en_content;
        
        strapi.log.info('AI processing completed for article update:', data.title);
      } catch (error) {
        strapi.log.error('AI processing failed during update, using fallback:', error);
      }
    }
  }
};
