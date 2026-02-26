'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { searchServiceApi } from '@/lib/api';
import { Article } from '@/types';
import { useLocale } from 'next-intl';

export default function SearchPage() {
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

  const articles: Article[] = data?.data?.articles || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">搜索文章</h1>
          
          <form onSubmit={handleSearch} className="max-w-2xl">
            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="输入搜索关键词..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                搜索
              </button>
            </div>
          </form>
        </div>

        {query && (
          <div className="mb-6">
            <p className="text-gray-600">
              搜索结果: <span className="font-semibold">&quot;{query}&quot;</span>
              {data?.data?.count !== undefined && (
                <span className="ml-2">({data.data.count} 篇文章)</span>
              )}
            </p>
          </div>
        )}

        {isLoading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">搜索中...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">搜索出错，请稍后重试</p>
          </div>
        )}

        {!isLoading && !error && articles.length > 0 && (
          <div className="grid gap-6">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/${locale}/articles/${article.id}`}
                className="block bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-2 hover:text-blue-600">
                  {article.title}
                </h2>
                <p className="text-gray-600 mb-4">{article.summary}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  {article.author && <span>作者: {article.author}</span>}
                  <span>浏览: {article.viewCount}</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!isLoading && !error && query && articles.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm">
            <p className="text-gray-600 text-lg">没有找到相关文章</p>
            <p className="text-gray-500 mt-2">请尝试其他关键词</p>
          </div>
        )}
      </div>
    </div>
  );
}
