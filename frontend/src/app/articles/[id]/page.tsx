import React from 'react';
import Link from 'next/link';
import { ArrowLeft as ArrowLeftIcon, Calendar as CalendarIcon, User as UserIcon, Eye as EyeIcon } from 'lucide-react';
import { articleApi } from '@/lib/api';

export default async function ArticleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  let article = null;
  
  try {
    const { id } = await params;
    article = await articleApi.getArticle(parseInt(id));
  } catch (error) {
    console.error('Failed to fetch article:', error);
    // 使用模拟数据
    const { id } = await params;
    article = {
      id: id,
      title: '示例文章标题',
      content: '<h2>文章内容</h2><p>这是一篇示例文章，用于展示页面布局。</p>',
      summary: '这是文章摘要，描述了文章的主要内容。',
      coverImage: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=healthy%20lifestyle%20article%20cover&size=1024x768',
      author: '健康专家',
      viewCount: 1234,
      publishDate: '2024-01-01',
      categoryId: 1,
      categoryName: '营养健康'
    };
  }

  if (!article) {
    return (
      <div className="container mx-auto py-16">
        <div className="flex items-center space-x-4 mb-8">
          <Link 
            href="/" 
            className="flex items-center text-gray-600 hover:text-green-600 transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            <span>返回首页</span>
          </Link>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">文章不存在</h1>
          <p className="text-gray-600 mb-8">抱歉，您访问的文章不存在或已被删除。</p>
          <Link 
            href="/" 
            className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-full hover:bg-green-700 transition-colors"
          >
            <span>返回首页</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-16">
      {/* 面包屑导航 */}
      <div className="flex items-center space-x-4 mb-8">
        <Link 
          href="/" 
          className="flex items-center text-gray-600 hover:text-green-600 transition-colors"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          <span>返回首页</span>
        </Link>
        <span className="text-gray-400">/</span>
        <Link 
          href={`/categories/${article.categoryId}`} 
          className="text-gray-600 hover:text-green-600 transition-colors"
        >
          {article.categoryName}
        </Link>
        <span className="text-gray-400">/</span>
        <span className="text-gray-400 truncate max-w-xs">{article.title}</span>
      </div>

      {/* 文章内容 */}
      <div className="max-w-3xl mx-auto">
        {/* 文章标题和元信息 */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
            <div className="flex items-center">
              <UserIcon className="h-4 w-4 mr-2" />
              <span>{article.author}</span>
            </div>
            <div className="flex items-center">
              <CalendarIcon className="h-4 w-4 mr-2" />
              <span>{article.publishDate}</span>
            </div>
            <div className="flex items-center">
              <EyeIcon className="h-4 w-4 mr-2" />
              <span>{article.viewCount} 阅读</span>
            </div>
          </div>
        </div>

        {/* 文章封面图 */}
        {article.coverImage && (
          <div className="mb-12 rounded-xl overflow-hidden shadow-lg">
            <img 
              src={article.coverImage} 
              alt={article.title} 
              className="w-full h-auto object-cover"
            />
          </div>
        )}

        {/* 文章正文 */}
        <div className="prose prose-lg max-w-none mb-12">
          <div dangerouslySetInnerHTML={{ __html: article.content }} />
        </div>

        {/* 分享和互动 */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors">
                <span>点赞</span>
                <span className="text-sm">128</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors">
                <span>收藏</span>
                <span className="text-sm">45</span>
              </button>
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors">
                <span>分享</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors">
                <span>举报</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}