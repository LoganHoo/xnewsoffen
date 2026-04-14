export const SITE_CONFIG = {
  name: {
    zh: '健康脉搏',
    en: 'HealthPulse'
  },
  description: {
    zh: '健康脉搏 - 提供专业的健康资讯、营养指南、运动健身、心理健康、疾病预防和健康科技资讯',
    en: 'HealthPulse - Professional health information, nutrition guides, fitness, mental health, disease prevention and health technology news'
  },
  keywords: {
    zh: '健康,营养,运动,健身,心理健康,疾病预防,健康科技,养生,保健,医疗',
    en: 'health, nutrition, fitness, exercise, mental health, disease prevention, health technology, wellness, medical'
  },
  url: 'http://localhost:3001'
};

interface Article {
  title_zh?: string;
  title_en?: string;
  summary_zh?: string;
  summary_en?: string;
  categoryName?: string;
  publishDate?: string;
  author?: string;
  coverImage?: string;
}

interface Category {
  name_zh?: string;
  name_en?: string;
}

export const getArticleMetadata = (article: Article, lang: string) => {
  const title = lang === 'zh' ? article.title_zh : article.title_en;
  const summary = lang === 'zh' ? article.summary_zh : article.summary_en;
  const categoryName = article.categoryName || '';
  
  const keywords = lang === 'zh' 
    ? `${title},${categoryName},健康资讯,健康知识,养生保健`
    : `${title},${categoryName},health information,health knowledge,wellness`;
  
  return {
    title: `${title} - ${SITE_CONFIG.name[lang as 'zh' | 'en']}`,
    description: summary,
    keywords: keywords,
    openGraph: {
      title: title,
      description: summary,
      type: 'article',
      publishedTime: article.publishDate,
      authors: [article.author || SITE_CONFIG.name[lang as 'zh' | 'en']],
      images: article.coverImage ? [
        {
          url: article.coverImage,
          width: 1024,
          height: 768,
          alt: title,
        }
      ] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: title,
      description: summary,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  };
};

export const getCategoryMetadata = (category: Category, lang: string) => {
  const name = lang === 'zh' ? category.name_zh : category.name_en;
  
  const keywords = lang === 'zh'
    ? `${name},健康分类,${name}资讯`
    : `${name},health category,${name} news`;
  
  return {
    title: `${name} - ${SITE_CONFIG.name[lang as 'zh' | 'en']}`,
    description: lang === 'zh'
      ? `浏览${name}分类下的所有健康资讯文章，获取专业的${name}知识和建议`
      : `Browse all health articles in ${name} category, get professional ${name} knowledge and advice`,
    keywords: keywords,
    openGraph: {
      title: name,
      type: 'website',
    },
  };
};

export const getHomeMetadata = (lang: string) => {
  return {
    title: SITE_CONFIG.name[lang as 'zh' | 'en'],
    description: SITE_CONFIG.description[lang as 'zh' | 'en'],
    keywords: SITE_CONFIG.keywords[lang as 'zh' | 'en'],
    openGraph: {
      title: SITE_CONFIG.name[lang as 'zh' | 'en'],
      description: SITE_CONFIG.description[lang as 'zh' | 'en'],
      type: 'website',
      url: SITE_CONFIG.url,
    },
    twitter: {
      card: 'summary_large_image',
      title: SITE_CONFIG.name[lang as 'zh' | 'en'],
      description: SITE_CONFIG.description[lang as 'zh' | 'en'],
    },
  };
};
