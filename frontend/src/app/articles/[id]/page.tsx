import React from 'react';
import Link from 'next/link';
import { ArrowLeft as ArrowLeftIcon, Calendar as CalendarIcon, User as UserIcon, Eye as EyeIcon } from 'lucide-react';
import { articleApi } from '@/lib/api';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AdBanner from '@/components/AdBanner';
import ArticleImage from '@/components/ArticleImage';

export const dynamic = 'force-dynamic';

export default async function ArticleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  let article = null;
  
  try {
    const { id } = await params;
    article = await articleApi.getArticle(id);
  } catch (error) {
    console.error('Failed to fetch article:', error);
    const { id } = await params;
    article = {
      id: id,
      title: '示例文章标题',
      content: '<h2>文章内容</h2><p>这是一篇示例文章，用于展示页面布局。</p>',
      summary: '这是文章摘要，描述了文章的主要内容。',
      coverImage: '/images/default-article-cover.svg',
      author: '健康专家',
      viewCount: 1234,
      publishDate: '2024-01-01',
      categoryId: 1,
      categoryName: '营养健康'
    };
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-primary-50 dark:bg-slate-900 flex flex-col">
        <Navigation />
        <main className="flex-1 max-w-4xl mx-auto px-4 py-8 pt-24">
          <div className="bg-white dark:bg-slate-800 shadow-lg rounded-xl p-8 text-center border border-gray-100 dark:border-slate-700">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">文章不存在</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">抱歉，您访问的文章不存在或已被删除。</p>
            <Link 
              href="/" 
              className="inline-flex items-center px-6 py-3 bg-primary-500 text-white font-medium rounded-full hover:bg-primary-600 transition-colors"
            >
              <ArrowLeftIcon className="w-5 h-5 mr-2" />
              <span>返回首页</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-50 dark:bg-slate-900 flex flex-col">
      <Navigation />
      
      <div className="bg-white dark:bg-slate-800 py-4 border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4">
          <AdBanner position="article_top" />
        </div>
      </div>

      <main className="flex-1 max-w-4xl mx-auto px-4 py-8 pt-20">
        <article className="bg-white dark:bg-slate-800 shadow-lg rounded-xl p-8 border border-gray-100 dark:border-slate-700">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            {article.title}
          </h1>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6">
            {article.author && (
              <span className="flex items-center gap-1">
                <UserIcon className="w-4 h-4" />
                {article.author}
              </span>
            )}
            {article.publishDate && (
              <span className="flex items-center gap-1">
                <CalendarIcon className="w-4 h-4" />
                {new Date(article.publishDate).toLocaleDateString('zh-CN')}
              </span>
            )}
            <span className="flex items-center gap-1">
              <EyeIcon className="w-4 h-4" />
              {article.viewCount} 浏览
            </span>
          </div>

          {article.coverImage && (
            <div className="mb-8">
              <ArticleImage 
                src={article.coverImage} 
                alt={article.title || '文章封面'} 
                className="w-full h-64 object-cover rounded-lg shadow-md"
              />
            </div>
          )}

          <div className="text-lg leading-relaxed text-gray-700 dark:text-gray-300 mb-8 prose dark:prose-invert max-w-none">
            {article.content ? (
              <div dangerouslySetInnerHTML={{ __html: article.content }} />
            ) : (
              <p className="text-gray-500 dark:text-gray-400 italic">暂无内容</p>
            )}
          </div>

          <div className="py-6 bg-gray-50 dark:bg-slate-700 my-6 rounded-lg">
            <div className="text-center text-sm text-gray-500 dark:text-gray-400 mb-2">广告</div>
            <AdBanner position="article_sidebar" />
          </div>

          <div className="flex gap-2 mt-6">
            <button className="px-4 py-2 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-lg
                             hover:bg-gray-200 dark:hover:bg-slate-600 hover:shadow-md
                             focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                             transition-all duration-200 cursor-pointer"
                    aria-label="分享到微信">
              微信
            </button>
            <button className="px-4 py-2 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-lg
                             hover:bg-gray-200 dark:hover:bg-slate-600 hover:shadow-md
                             focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                             transition-all duration-200 cursor-pointer"
                    aria-label="分享到微博">
              微博
            </button>
          </div>
        </article>

        <div className="py-8 bg-white dark:bg-slate-800 my-8 rounded-lg border border-gray-100 dark:border-slate-700">
          <AdBanner position="article_bottom" />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
