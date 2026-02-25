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
  name: string;
  slug: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: { code: string; message: string };
}
