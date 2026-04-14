import React from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { articleApi } from '@/lib/api';
import ArticleCard from '@/components/ArticleCard';
import AdBanner from '@/components/AdBanner';
import InFeedAd from '@/components/InFeedAd';

export default async function ArticlesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  unstable_setRequestLocale(lang);
  const t = await getTranslations({ locale: lang, namespace: 'articles' });
  let articles = [];
  
  try {
    articles = await articleApi.getArticles();
  } catch (error) {
    console.error('Failed to fetch articles:', error);
    articles = [
      {
        id: 1,
        title: '健康饮食指南：如何搭配营养均衡的膳食',
        summary: '了解如何搭配营养均衡的膳食，为身体提供所需的各类营养素，保持健康的生活方式。',
        coverImage: '/images/default-article-cover.svg',
        author: '营养专家',
        viewCount: 1234,
        publishDate: '2024-01-15',
      },
      {
        id: 2,
        title: '科学运动：制定适合你的运动计划',
        summary: '根据个人体质和目标，制定科学的运动计划，提高身体素质，预防慢性疾病。',
        coverImage: '/images/default-article-cover.svg',
        author: '健身教练',
        viewCount: 2345,
        publishDate: '2024-01-14',
      },
      {
        id: 3,
        title: '睡眠健康：改善睡眠质量的实用方法',
        summary: '探索改善睡眠质量的有效方法，建立健康的作息习惯，提升精神状态和工作效率。',
        coverImage: '/images/default-article-cover.svg',
        author: '睡眠专家',
        viewCount: 1876,
        publishDate: '2024-01-13',
      },
      {
        id: 4,
        title: '心理健康：应对压力的有效策略',
        summary: '学习应对压力的有效策略，维护心理健康，提高生活质量和幸福感。',
        coverImage: '/images/default-article-cover.svg',
        author: '心理医生',
        viewCount: 3456,
        publishDate: '2024-01-12',
      },
      {
        id: 5,
        title: '预防疾病：常见疾病的早期症状识别',
        summary: '了解常见疾病的早期症状，及时就医，提高治疗成功率，保护身体健康。',
        coverImage: '/images/default-article-cover.svg',
        author: '医学专家',
        viewCount: 4321,
        publishDate: '2024-01-11',
      },
      {
        id: 6,
        title: '营养补充：维生素和矿物质的重要性',
        summary: '了解维生素和矿物质对身体的重要性，合理补充营养，维持身体正常功能。',
        coverImage: '/images/default-article-cover.svg',
        author: '营养师',
        viewCount: 987,
        publishDate: '2024-01-10',
      },
    ];
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <AdBanner position="search_top" />
        </div>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('title')}
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            {t('description')}
          </p>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div className="text-gray-600">
            {t('foundCount', { count: articles.length })}
          </div>
          <Link 
            href={`/${lang}/search`} 
            className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Search className="h-4 w-4 mr-2" />
            <span>{t('searchArticles')}</span>
          </Link>
        </div>

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article: { id: number | string; title: string; summary: string; author: string; viewCount: number; publishDate: string; coverImage?: string; categoryId?: number; categoryName?: string }, index: number) => (
              <React.Fragment key={article.id}>
                <ArticleCard
                  id={String(article.id)}
                  title={article.title}
                  summary={article.summary}
                  coverImage={article.coverImage}
                  viewCount={article.viewCount}
                  publishDate={article.publishDate}
                  categoryId={article.categoryId}
                  categoryName={article.categoryName}
                  lang={lang}
                />
                {(index + 1) % 4 === 0 && index !== articles.length - 1 && (
                  <div className="col-span-1 md:col-span-2 lg:col-span-3">
                    <InFeedAd />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('noArticles')}
            </h2>
            <p className="text-gray-600 mb-8">
              {t('noArticlesDescription')}
            </p>
            <Link 
              href={`/${lang}`} 
              className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-full hover:bg-green-700 transition-colors"
            >
              <span>{t('backToHome')}</span>
            </Link>
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <nav className="flex items-center space-x-2">
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled>
              {t('previousPage')}
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg">
              1
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              2
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              3
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              {t('nextPage')}
            </button>
          </nav>
        </div>

        <div className="mt-8">
          <AdBanner position="search_bottom" />
        </div>
      </div>
    </div>
  );
}
