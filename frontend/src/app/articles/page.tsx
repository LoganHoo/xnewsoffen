import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Eye, Calendar, Search, ArrowRight } from 'lucide-react';
import { articleApi } from '@/lib/api';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AdBanner from '@/components/AdBanner';
import ArticleImage from '@/components/ArticleImage';

export const dynamic = 'force-dynamic';

export default async function ArticlesPage() {
  let articles = [];
  
  try {
    articles = await articleApi.getArticles();
  } catch (error) {
    console.error('Failed to fetch articles:', error);
    articles = [];
  }

  return (
    <div className="min-h-screen bg-primary-50 dark:bg-slate-900 flex flex-col">
      <Navigation />
      
      <div className="bg-white dark:bg-slate-800 py-4 border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4">
          <AdBanner position="article_top" />
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 pt-20">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            健康资讯文章
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl">
            探索最新的健康资讯，获取专业的健康知识和生活建议
          </p>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div className="text-gray-600 dark:text-gray-400">
            共找到 <span className="font-semibold text-primary-600 dark:text-primary-400">{articles.length}</span> 篇文章
          </div>
          <Link 
            href="/search" 
            className="inline-flex items-center px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors text-gray-700 dark:text-gray-300"
          >
            <Search className="h-4 w-4 mr-2" />
            <span>搜索文章</span>
          </Link>
        </div>

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article: { id: number | string; title: string; summary: string; author: string; viewCount: number; publishDate: string; coverImage?: string }) => (
              <Link 
                key={article.id}
                href={`/articles/${article.id}`}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-100 dark:border-slate-700"
              >
                <div className="relative h-48 overflow-hidden">
                  <ArticleImage 
                    src={article.coverImage} 
                    alt={article.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                    {new Date(article.publishDate).toLocaleDateString('zh-CN')}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {article.summary}
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 text-sm">
                        <Eye className="h-4 w-4" />
                        <span>{article.viewCount} 阅读</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 text-sm">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(article.publishDate).toLocaleDateString('zh-CN')}</span>
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                    <span>阅读全文</span>
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-12 text-center border border-gray-100 dark:border-slate-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              暂无文章
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              目前还没有文章，请稍后再来查看。
            </p>
            <Link 
              href="/" 
              className="inline-flex items-center px-6 py-3 bg-primary-500 text-white font-medium rounded-full hover:bg-primary-600 transition-colors"
            >
              <span>返回首页</span>
            </Link>
          </div>
        )}

        <div className="py-8 bg-white dark:bg-slate-800 my-8 rounded-lg border border-gray-100 dark:border-slate-700">
          <AdBanner position="article_bottom" />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
