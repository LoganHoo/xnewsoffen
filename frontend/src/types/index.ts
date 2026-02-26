export interface Article {
  id: number;
  title: string;
  summary: string;
  coverImage?: string;
  author?: string;
  publishDate?: string;
  viewCount: number;
  likeCount?: number;
  content?: string;
}

export interface Category {
  id: number;
  name_en: string;
  name_zh: string;
  slug: string;
}

export interface SearchResult {
  query: string;
  count: number;
  articles: Article[];
}

export interface RecommendationResult {
  type: string;
  count: number;
  articles: Article[];
  period?: string;
  forArticleId?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: { code: string; message: string };
}
