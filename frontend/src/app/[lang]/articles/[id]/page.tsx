import React from 'react';
import Link from 'next/link';
import { articleApi } from '@/lib/api';
import AdBanner from '@/components/AdBanner';
import InArticleAd from '@/components/InArticleAd';
import ArticleImage from '@/components/ArticleImage';
import { Metadata } from 'next';
import { getArticleMetadata } from '@/lib/seo';
import { ArrowLeft, User, Calendar, Eye } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ lang: string; id: string }> }): Promise<Metadata> {
  const { lang, id } = await params;
  try {
    const article = await articleApi.getArticle(id);
    return getArticleMetadata(article, lang);
  } catch {
    return {
      title: lang === 'zh' ? '文章详情 - 健康脉搏' : 'Article Detail - HealthPulse',
    };
  }
}

function insertAdInContent(content: string): React.ReactNode[] {
  const paragraphs = content.split(/<\/p>|<\/h[1-6]>|<br\s*\/?>/);
  
  if (paragraphs.length < 4) {
    return [<div key="content" dangerouslySetInnerHTML={{ __html: content }} />];
  }
  
  const elements: React.ReactNode[] = [];
  let currentContent = '';
  
  paragraphs.forEach((paragraph, index) => {
    const closingTag = content.match(/<\/p>|<\/h[1-6]>|<br\s*\/?>/g)?.[index] || '';
    currentContent += paragraph + closingTag;
    
    if (index === 2) {
      elements.push(
        <div key={`content-${index}`} dangerouslySetInnerHTML={{ __html: currentContent }} />
      );
      elements.push(<InArticleAd key="ad-in-article" />);
      currentContent = '';
    }
  });
  
  if (currentContent) {
    elements.push(
      <div key="content-last" dangerouslySetInnerHTML={{ __html: currentContent }} />
    );
  }
  
  return elements;
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ lang: string; id: string }> }) {
  let article = null;
  
  try {
    const { id } = await params;
    article = await articleApi.getArticle(id);
  } catch (err) {
    console.error('Failed to fetch article:', err);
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

  const { lang } = await params;

  const content = article.content_zh || article.content_en || article.content;

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white dark:bg-slate-800 shadow-lg rounded-xl p-8 text-center border border-gray-100 dark:border-slate-700">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">文章不存在</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">抱歉，您访问的文章不存在或已被删除。</p>
          <Link 
            href={`/${lang}`} 
            className="inline-flex items-center px-6 py-3 bg-primary-500 text-white font-medium rounded-full hover:bg-primary-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            <span>返回首页</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white dark:bg-slate-800 py-4 border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4">
          <AdBanner position="article_top" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <article className="bg-white dark:bg-slate-800 shadow-lg rounded-xl p-8 border border-gray-100 dark:border-slate-700">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            {lang === 'zh' ? (article.title_zh || article.title) : (article.title_en || article.title || '无标题')}
          </h1>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6">
            {article.author && (
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {article.author}
              </span>
            )}
            {article.publishDate && (
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {new Date(article.publishDate).toLocaleDateString('zh-CN')}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {article.viewCount} 浏览
            </span>
          </div>

          {article.coverImage && (
            <div className="mb-8">
              <ArticleImage 
                src={article.coverImage} 
                alt={lang === 'zh' ? (article.title_zh || article.title || '文章封面') : (article.title_en || article.title || 'Article Cover')} 
                className="w-full h-64 object-cover rounded-lg shadow-md"
              />
            </div>
          )}

          <div className="text-lg leading-relaxed text-gray-700 dark:text-gray-300 mb-8 prose dark:prose-invert max-w-none">
            {content ? (
              insertAdInContent(content)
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
      </div>
    </>
  );
}
