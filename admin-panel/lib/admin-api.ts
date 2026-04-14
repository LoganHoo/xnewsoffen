'use client';

import { useState, useEffect } from 'react';
import { API_CONFIG } from '@/config/api.config';

export interface Article {
  id: number;
  title: string;
  title_en: string;
  title_zh: string;
  summary: string;
  summary_en: string;
  summary_zh: string;
  content: string;
  content_en: string;
  content_zh: string;
  coverImage: string;
  author: string;
  category_id: number;
  publishDate: string;
  viewCount: number;
  likeCount: number;
  shareCount: number;
  source_url?: string;
  is_collected?: boolean;
  collection_status?: string;
  status?: string;
  category?: {
    name_zh: string;
  };
}

export interface Category {
  id: number;
  name: string;
  name_en: string;
  name_zh: string;
  slug: string;
  description?: string;
}

export interface ArticleSource {
  id: number;
  name: string;
  url: string;
  source_type: string;
  config: any;
  is_active: boolean;
  last_collection: string | null;
  collection_interval: number;
  created_at: string;
}

export interface CollectionTask {
  id: number;
  source_id: number;
  status: string;
  articles_collected: number;
  error_message: string | null;
  started_at: string | null;
  completed_at: string | null;
  created_at: string;
}

export interface AdPosition {
  id: number;
  name: string;
  slug: string;
  description: string;
  position_type: string;
  width: number | null;
  height: number | null;
  is_active: boolean;
  created_at: string;
}

export interface Advertisement {
  id: number;
  position_id: number;
  title: string;
  ad_code: string;
  image_url: string;
  link_url: string;
  start_date: string | null;
  end_date: string | null;
  priority: number;
  is_active: boolean;
  click_count: number;
  impression_count: number;
  created_at: string;
  updated_at: string;
}

const API_BASE_URL = API_CONFIG.CONTENT_API_URL;

class AdminApi {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Request failed');
    }

    const data = await response.json();
    return data.data as T;
  }

  async getArticles(): Promise<{ articles: Article[] }> {
    return this.request('/admin/articles');
  }

  async getArticle(id: number): Promise<Article> {
    return this.request(`/admin/articles/${id}`);
  }

  async createArticle(article: Partial<Article>): Promise<{ id: number }> {
    return this.request('/admin/articles', {
      method: 'POST',
      body: JSON.stringify(article),
    });
  }

  async updateArticle(id: number, article: Partial<Article>): Promise<void> {
    return this.request(`/admin/articles/${id}`, {
      method: 'PUT',
      body: JSON.stringify(article),
    });
  }

  async deleteArticle(id: number): Promise<void> {
    return this.request(`/admin/articles/${id}`, {
      method: 'DELETE',
    });
  }

  async getCategories(): Promise<{ categories: Category[] }> {
    return this.request('/admin/categories');
  }

  async getCategory(id: number): Promise<Category> {
    return this.request(`/admin/categories/${id}`);
  }

  async createCategory(category: Partial<Category>): Promise<{ id: number }> {
    return this.request('/admin/categories', {
      method: 'POST',
      body: JSON.stringify(category),
    });
  }

  async updateCategory(id: number, category: Partial<Category>): Promise<void> {
    return this.request(`/admin/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(category),
    });
  }

  async deleteCategory(id: number): Promise<void> {
    return this.request(`/admin/categories/${id}`, {
      method: 'DELETE',
    });
  }

  async getArticleSources(): Promise<{ sources: ArticleSource[] }> {
    return this.request('/admin/article-sources');
  }

  async getArticleSource(id: number): Promise<ArticleSource> {
    return this.request(`/admin/article-sources/${id}`);
  }

  async createArticleSource(source: Partial<ArticleSource>): Promise<{ id: number }> {
    return this.request('/admin/article-sources', {
      method: 'POST',
      body: JSON.stringify(source),
    });
  }

  async updateArticleSource(id: number, source: Partial<ArticleSource>): Promise<void> {
    return this.request(`/admin/article-sources/${id}`, {
      method: 'PUT',
      body: JSON.stringify(source),
    });
  }

  async deleteArticleSource(id: number): Promise<void> {
    return this.request(`/admin/article-sources/${id}`, {
      method: 'DELETE',
    });
  }

  async collectFromSource(id: number): Promise<{ articles_collected: number; task_id: number }> {
    return this.request(`/admin/article-sources/${id}/collect`, {
      method: 'POST',
    });
  }

  async getCollectionTasks(): Promise<{ tasks: CollectionTask[] }> {
    return this.request('/admin/collection-tasks');
  }

  async getAdPositions(): Promise<{ positions: AdPosition[] }> {
    return this.request('/admin/ad-positions');
  }

  async getAdPosition(id: number): Promise<AdPosition> {
    return this.request(`/admin/ad-positions/${id}`);
  }

  async createAdPosition(position: Partial<AdPosition>): Promise<{ id: number }> {
    return this.request('/admin/ad-positions', {
      method: 'POST',
      body: JSON.stringify(position),
    });
  }

  async updateAdPosition(id: number, position: Partial<AdPosition>): Promise<void> {
    return this.request(`/admin/ad-positions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(position),
    });
  }

  async deleteAdPosition(id: number): Promise<void> {
    return this.request(`/admin/ad-positions/${id}`, {
      method: 'DELETE',
    });
  }

  async getAdvertisements(): Promise<{ advertisements: Advertisement[] }> {
    return this.request('/admin/advertisements');
  }

  async getAdvertisement(id: number): Promise<Advertisement> {
    return this.request(`/admin/advertisements/${id}`);
  }

  async createAdvertisement(advertisement: Partial<Advertisement>): Promise<{ id: number }> {
    return this.request('/admin/advertisements', {
      method: 'POST',
      body: JSON.stringify(advertisement),
    });
  }

  async updateAdvertisement(id: number, advertisement: Partial<Advertisement>): Promise<void> {
    return this.request(`/admin/advertisements/${id}`, {
      method: 'PUT',
      body: JSON.stringify(advertisement),
    });
  }

  async deleteAdvertisement(id: number): Promise<void> {
    return this.request(`/admin/advertisements/${id}`, {
      method: 'DELETE',
    });
  }

  async translateArticle(id: number | string, targetLang: string = 'both'): Promise<{
    id: string;
    title_en: string;
    title_zh: string;
  }> {
    return this.request(`/admin/articles/${id}/translate`, {
      method: 'POST',
      body: JSON.stringify({ target_lang: targetLang }),
    });
  }

  async translateText(text: string, sourceLang: string, targetLang: string): Promise<{
    original: string;
    translated: string;
    source_lang: string;
    target_lang: string;
  }> {
    return this.request('/admin/translate', {
      method: 'POST',
      body: JSON.stringify({
        text,
        source_lang: sourceLang,
        target_lang: targetLang,
      }),
    });
  }

  async rewriteArticle(id: number | string, lang: string = 'zh'): Promise<{
    id: string;
    title_en: string;
    title_zh: string;
    summary_en: string;
    summary_zh: string;
  }> {
    return this.request(`/admin/articles/${id}/rewrite`, {
      method: 'POST',
      body: JSON.stringify({ lang }),
    });
  }

  async batchRewrite(): Promise<{ message: string }> {
    return this.request('/admin/rewrite/batch', {
      method: 'POST',
    });
  }
}

export const adminApi = new AdminApi();

export function useAdminApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = async <T>(fn: () => Promise<T>): Promise<T | null> => {
    setLoading(true);
    setError(null);
    try {
      const result = await fn();
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, execute };
}