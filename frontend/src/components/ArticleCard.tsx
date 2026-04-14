import React from 'react';
import { ArrowRight, Eye, Calendar } from 'lucide-react';
import Link from 'next/link';
import ArticleImage from './ArticleImage';

interface ArticleCardProps {
  id: string;
  title: string;
  summary: string;
  author?: string;
  viewCount: number;
  publishDate: string;
  coverImage?: string;
  categoryId?: number;
  categoryName?: string;
  lang: string;
}

export default function ArticleCard({
  id,
  title,
  summary,
  viewCount,
  publishDate,
  coverImage,
  categoryName,
  lang,
}: ArticleCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-100 dark:border-slate-700">
      <div className="relative h-48 overflow-hidden">
        <ArticleImage 
          src={coverImage} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-gray-700 dark:text-gray-300">
          {new Date(publishDate).toLocaleDateString('zh-CN')}
        </div>
        {categoryName && (
          <div className="absolute top-4 left-4 bg-primary-500/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-white">
            {categoryName}
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
          {summary}
        </p>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 text-sm">
              <Eye className="h-4 w-4" />
              <span>{viewCount} 阅读</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 text-sm">
              <Calendar className="h-4 w-4" />
              <span>{new Date(publishDate).toLocaleDateString('zh-CN')}</span>
            </div>
          </div>
        </div>
        <Link
          href={`/${lang}/articles/${id}`}
          className="inline-flex items-center text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
        >
          <span>阅读全文</span>
          <ArrowRight className="h-4 w-4 ml-2" />
        </Link>
      </div>
    </div>
  );
}
