import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { Metadata } from 'next';

import { articleApi } from '@/lib/api';
import logger from '@/lib/logger';
import ArticleCard from '@/components/ArticleCard';
import ToolSection from '@/components/ToolSection';
import HeroSection from '@/components/HeroSection';
import FeatureSection from '@/components/FeatureSection';
import TestimonialSection from '@/components/TestimonialSection';
import NewsletterSection from '@/components/NewsletterSection';
import Navigation from '@/components/Navigation';
import AdBanner from '@/components/AdBanner';
import InFeedAd from '@/components/InFeedAd';
import { getHomeMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return getHomeMetadata(lang);
}

const fallbackArticles = [
  {
    id: 'fallback-001',
    title: 'The Importance of Healthy Eating',
    summary: 'Learn how to improve your quality of life through healthy eating',
    coverImage: '/images/default-article-cover.jpg',
    author: 'Health Expert',
    viewCount: 1234,
    publishDate: '2024-01-01T00:00:00Z'
  },
  {
    id: 'fallback-002',
    title: 'Benefits of Daily Exercise',
    summary: 'Explore exercise methods suitable for different age groups',
    coverImage: '/images/default-article-cover.jpg',
    author: 'Fitness Coach',
    viewCount: 987,
    publishDate: '2024-01-02T00:00:00Z'
  },
  {
    id: 'fallback-003',
    title: 'Mental Health Management',
    summary: 'Learn how to maintain good mental health',
    coverImage: '/images/default-article-cover.jpg',
    author: 'Mental Health Expert',
    viewCount: 1567,
    publishDate: '2024-01-03T00:00:00Z'
  },
  {
    id: 'fallback-004',
    title: 'Benefits of Adequate Sleep',
    summary: 'Understand the important impact of sleep on physical health',
    coverImage: '/images/default-article-cover.jpg',
    author: 'Sleep Expert',
    viewCount: 876,
    publishDate: '2024-01-04T00:00:00Z'
  },
  {
    id: 'fallback-005',
    title: 'Stress Management Techniques',
    summary: 'Master effective stress relief methods',
    coverImage: '/images/default-article-cover.jpg',
    author: 'Health Consultant',
    viewCount: 1123,
    publishDate: '2024-01-05T00:00:00Z'
  },
  {
    id: 'fallback-006',
    title: 'Immune System Boosting',
    summary: 'Explore natural ways to enhance immunity',
    coverImage: '/images/default-article-cover.jpg',
    author: 'Nutritionist',
    viewCount: 1345,
    publishDate: '2024-01-06T00:00:00Z'
  }
];

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  unstable_setRequestLocale(lang);
  const t = await getTranslations({ locale: lang, namespace: 'home' });
  
  let articles = [];
  
  try {
    articles = await articleApi.getArticles();
  } catch (error) {
    logger.error('HomePage', 'Failed to fetch articles, using fallback data', error);
    articles = fallbackArticles;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white dark:from-slate-900 dark:to-slate-800">
      <Navigation />

      <HeroSection />

      <div className="py-8 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdBanner position="home_top" />
        </div>
      </div>

      <FeatureSection />

      <section className="py-20 bg-gradient-to-b from-white to-primary-50 dark:from-slate-800 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t('featuredArticles')}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              {t('featuredDescription')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(0, 3).map((article: { id: number | string; title: string; summary: string; author: string; viewCount: number; publishDate: string; coverImage?: string; categoryId?: number; categoryName?: string }, index: number) => (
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
                {(index + 1) % 2 === 0 && index !== 2 && (
                  <div className="col-span-1 md:col-span-2 lg:col-span-3">
                    <InFeedAd />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              href={`/${lang}/articles`}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-500 text-white font-medium rounded-full hover:bg-primary-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span>{t('viewMoreArticles')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="py-8 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdBanner position="home_bottom" />
        </div>
      </div>

      <ToolSection />

      <section className="py-20 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t('latestNews')}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              {t('latestNewsDescription')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(3, 6).map((article: { id: number | string; title: string; summary: string; author: string; viewCount: number; publishDate: string; coverImage?: string; categoryId?: number; categoryName?: string }, index: number) => (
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
                {(index + 1) % 2 === 0 && index !== 2 && (
                  <div className="col-span-1 md:col-span-2 lg:col-span-3">
                    <InFeedAd />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      <TestimonialSection />

      <div className="py-8 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdBanner position="home_bottom" />
        </div>
      </div>

      <NewsletterSection />
    </div>
  );
}
