'use client';

import { useQuery } from '@tanstack/react-query';
import { articleApi } from '@/lib/api';

export default function Home() {
  const { data, isLoading } = useQuery({
    queryKey: ['articles'],
    queryFn: articleApi.getArticles,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>加载中...</p>
      </div>
    );
  }

  const articles = data?.data?.articles || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">健康资讯头条</h1>
          <p className="text-gray-600">Health News</p>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article key={article.id} className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {article.title}
              </h2>
              <p className="text-gray-600 mb-4">{article.summary}</p>
              <div className="text-sm text-gray-500">
                <span>👁️ {article.viewCount}</span>
                {article.author && <span className="ml-4">✍️ {article.author}</span>}
              </div>
            </article>
          ))}
        </div>
        
        {articles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">暂无文章</p>
          </div>
        )}
      </main>
    </div>
  );
}
