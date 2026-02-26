import axios from 'axios';
import { API_CONFIG, isDocker } from '@/config/api.config';

// 从配置文件获取API基础URL
const CONTENT_API_URL = isDocker ? 'http://content-service:5001' : API_CONFIG.CONTENT_API_URL;
const SEARCH_API_URL = isDocker ? 'http://search-service:5003' : API_CONFIG.SEARCH_API_URL;
const RECOMMENDATION_API_URL = isDocker ? 'http://recommendation-service:5004' : API_CONFIG.RECOMMENDATION_API_URL;

// 创建axios实例，配置超时和默认错误处理
const createApiClient = (baseURL: string) => axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const contentApi = createApiClient(CONTENT_API_URL);
const searchApi = createApiClient(SEARCH_API_URL);
const recommendationApi = createApiClient(RECOMMENDATION_API_URL);

// 响应拦截器 - 统一错误处理
const setupInterceptors = (apiInstance: ReturnType<typeof axios.create>) => {
  apiInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response) {
        console.error('API Error:', error.response.status, error.response.data);
        return Promise.reject({
          message: error.response.data?.message || '请求失败',
          status: error.response.status,
          data: error.response.data
        });
      } else if (error.request) {
        console.error('Network Error:', error.message);
        return Promise.reject({
          message: '网络连接失败，请检查网络设置',
          status: 0
        });
      } else {
        console.error('Error:', error.message);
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
setupInterceptors(recommendationApi);

export const articleApi = {
  getArticles: async () => {
    try {
      const response = await contentApi.get('/api/v1/articles');
      return response.data.data.articles;
    } catch (error) {
      console.error('Failed to fetch articles:', error);
      throw error;
    }
  },

  getArticle: async (id: number) => {
    try {
      const response = await contentApi.get(`/api/v1/articles/${id}`);
      return response.data.data;
    } catch (error) {
      console.error(`Failed to fetch article ${id}:`, error);
      throw error;
    }
  },
};

export const categoryApi = {
  getCategories: async () => {
    try {
      const response = await contentApi.get('/api/v1/categories');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      throw error;
    }
  },

  getArticlesByCategory: async (categoryId: number, limit?: number) => {
    try {
      const params = new URLSearchParams();
      if (limit) params.append('limit', limit.toString());
      const response = await contentApi.get(`/api/v1/categories/${categoryId}/articles?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch articles for category ${categoryId}:`, error);
      throw error;
    }
  },
};

export const searchServiceApi = {
  searchArticles: async (query: string, lang?: string, limit?: number) => {
    try {
      const params = new URLSearchParams();
      params.append('q', query);
      if (lang) params.append('lang', lang);
      if (limit) params.append('limit', limit.toString());
      const response = await searchApi.get(`/api/v1/search?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to search articles with query "${query}":`, error);
      throw error;
    }
  },
};

export const recommendationServiceApi = {
  getTrending: async (limit?: number) => {
    try {
      const params = new URLSearchParams();
      if (limit) params.append('limit', limit.toString());
      const response = await recommendationApi.get(`/api/v1/recommendations/trending?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch trending articles:', error);
      throw error;
    }
  },

  getLatest: async (limit?: number) => {
    try {
      const params = new URLSearchParams();
      if (limit) params.append('limit', limit.toString());
      const response = await recommendationApi.get(`/api/v1/recommendations/latest?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch latest articles:', error);
      throw error;
    }
  },
};

export default contentApi;