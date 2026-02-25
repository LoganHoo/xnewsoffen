import axios from 'axios';
import { Article, Category } from '@/types';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const articleApi = {
  getArticles: async () => {
    const response = await api.get('/api/v1/articles');
    return response.data;
  },

  getArticle: async (id: number) => {
    const response = await api.get(`/api/v1/articles/${id}`);
    return response.data;
  },
};

export const categoryApi = {
  getCategories: async () => {
    const response = await api.get('/api/v1/categories');
    return response.data;
  },
};

export default api;
