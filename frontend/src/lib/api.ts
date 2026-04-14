import axios from 'axios';
import logger from './logger';

const getSearchApiUrl = () => {
  if (typeof window === 'undefined') {
    return process.env.NEXT_PUBLIC_SEARCH_SERVICE_URL || 'http://search-service:5003';
  }
  return '/api';
};

const getContentApiUrl = () => {
  if (typeof window === 'undefined') {
    return process.env.NEXT_PUBLIC_CONTENT_SERVICE_URL || 'http://content-service:5007';
  }
  return '/api/v1';
};

const createApiClient = (baseURL: string) => axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const contentApi = createApiClient(getContentApiUrl());
const searchApi = createApiClient(getSearchApiUrl());

const setupInterceptors = (apiInstance: ReturnType<typeof axios.create>) => {
  apiInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response) {
        logger.error('API', 'Request failed', {
          status: error.response.status,
          data: error.response.data
        });
        return Promise.reject({
          message: error.response.data?.message || '请求失败',
          status: error.response.status,
          data: error.response.data
        });
      } else if (error.request) {
        logger.error('API', 'Network error', error.message);
        return Promise.reject({
          message: '网络连接失败，请检查网络设置',
          status: 0
        });
      } else {
        logger.error('API', 'Unknown error', error.message);
        return Promise.reject({
          message: '发生未知错误',
          status: -1
        });
      }
    }
  );
};

setupInterceptors(contentApi);
setupInterceptors(searchApi);

export const articleApi = {
  getArticles: async () => {
    try {
      const response = await contentApi.get('/api/v1/articles');
      return response.data.data.articles;
    } catch (error) {
      logger.error('ArticleAPI', 'Failed to fetch articles', error);
      throw error;
    }
  },

  getArticle: async (id: string) => {
    try {
      const response = await contentApi.get(`/api/v1/articles/${id}`);
      return response.data.data;
    } catch (error) {
      logger.error('ArticleAPI', `Failed to fetch article ${id}`, error);
      throw error;
    }
  },
};

export const categoryApi = {
  getCategories: async () => {
    try {
      const response = await contentApi.get('/api/v1/categories');
      return response.data.data.categories;
    } catch (error) {
      logger.error('CategoryAPI', 'Failed to fetch categories', error);
      throw error;
    }
  },

  getArticlesByCategory: async (categoryId: number, limit?: number, page?: number) => {
    try {
      const params = new URLSearchParams();
      if (limit) params.append('limit', limit.toString());
      if (page) params.append('page', page.toString());
      const response = await contentApi.get(`/api/v1/categories/${categoryId}/articles?${params.toString()}`);
      return response.data.data;
    } catch (error) {
      logger.error('CategoryAPI', `Failed to fetch articles for category ${categoryId}`, error);
      throw error;
    }
  },
};

export const searchServiceApi = {
  searchArticles: async (query: string, lang?: string, limit?: number) => {
    try {
      const response = await searchApi.post('/search', {
        q: query,
        per_page: limit || 20,
        filters: lang ? { lang } : {}
      });
      return response.data;
    } catch (error) {
      logger.error('SearchServiceAPI', 'Failed to search articles', error);
      throw error;
    }
  },
};

export default contentApi;
