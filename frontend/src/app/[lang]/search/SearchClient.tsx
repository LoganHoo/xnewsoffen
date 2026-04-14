'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { searchServiceApi } from '@/lib/api';
import { useLocale } from 'next-intl';
import { Search, Eye, User, ArrowRight } from 'lucide-react';
import AdBanner from '@/components/AdBanner';
import ArticleImage from '@/components/ArticleImage';

interface SearchArticle {
  id: string;
  title_zh: string;
  title_en: string;
  summary_zh: string;
  summary_en: string;
  author: string;
  category: string;
  publish_date: number;
  view_count: number;
  like_count: number;
  share_count: number;
  tags: string[];
  keywords: string[];
  score: number;
}

interface Translations {
  title: string;
  placeholder: string;
  button: string;
  results: string;
  noResults: string;
  tryAgain: string;
  loading: string;
  error: string;
}

export default function SearchClient({ translations }: { translations: Translations }) {
  const locale = useLocale();
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(query);

  const { data, isLoading, error } = useQuery({
    queryKey: ['search', query],
    queryFn: () => query ? searchServiceApi.searchArticles(query) : null,
    enabled: !!query,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/${locale}/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const articles: SearchArticle[] = data?.articles || [];

  return (
    <>
      <div className="bg-white dark:bg-slate-800 py-4 border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4">
          <AdBanner position="search_top" />
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{translations.title}</h1>
          
          <form onSubmit={handleSearch} className="max-w-2xl">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={translations.placeholder}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg 
                           bg-white dark:bg-slate-800 text-gray-900 dark:text-white
                           focus:ring-2 focus:ring-primary-500 focus:border-transparent
                           transition-all duration-200"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-primary-500 text-white rounded-lg 
                         hover:bg-primary-600 hover:shadow-lg
                         focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                         transition-all duration-200 cursor-pointer"
              >
                {translations.button}
              </button>
            </div>
          </form>
        </div>

        {query && (
          <div className="mb-6">
            <p className="text-gray-600 dark:text-gray-400">
              {translations.results}: <span className="font-semibold text-gray-900 dark:text-white">&quot;{query}&quot;</span>
              {data?.total !== undefined && (
                <span className="ml-2">({data.total} 篇文章)</span>
              )}
            </p>
          </div>
        )}

        {isLoading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">{translations.loading}</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-800 dark:text-red-300">{translations.error}</p>
          </div>
        )}

        {!isLoading && !error && articles.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/${locale}/articles/${article.id}`}
                className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden 
                         hover:shadow-xl hover:-translate-y-1
                         transition-all duration-300 cursor-pointer
                         border border-gray-100 dark:border-slate-700"
              >
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    {locale === 'zh' ? article.title_zh : article.title_en}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {locale === 'zh' ? article.summary_zh : article.summary_en}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-4">
                      {article.author && (
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {article.author}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {article.view_count}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-primary-500" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!isLoading && !error && query && articles.length === 0 && (
          <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg shadow-md border border-gray-100 dark:border-slate-700">
            <Search className="w-16 h-16 text-gray-300 dark:text-slate-600 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400 text-lg">{translations.noResults}</p>
            <p className="text-gray-500 dark:text-gray-500 mt-2">{translations.tryAgain}</p>
          </div>
        )}
        
        {!query && (
          <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg shadow-md border border-gray-100 dark:border-slate-700">
            <Search className="w-16 h-16 text-gray-300 dark:text-slate-600 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400 text-lg">输入关键词开始搜索</p>
            <p className="text-gray-500 dark:text-gray-500 mt-2">搜索健康资讯、文章内容等</p>
          </div>
        )}
      </div>
      
      <div className="py-8 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4">
          <AdBanner position="search_bottom" />
        </div>
      </div>
    </>
  );
}
