import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Eye, Calendar, Search } from 'lucide-react';
import { articleApi } from '@/lib/api';

export default async function ArticlesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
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
        coverImage: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=healthy%20diet%20guide&size=1024x768',
        author: '营养专家',
        viewCount: 1234,
        publishDate: '2024-01-15',
      },
      {
        id: 2,
        title: '科学运动：制定适合你的运动计划',
        summary: '根据个人体质和目标，制定科学的运动计划，提高身体素质，预防慢性疾病。',
        coverImage: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=scientific%20exercise%20plan&size=1024x768',
        author: '健身教练',
        viewCount: 2345,
        publishDate: '2024-01-14',
      },
      {
        id: 3,
        title: '睡眠健康：改善睡眠质量的实用方法',
        summary: '探索改善睡眠质量的有效方法，建立健康的作息习惯，提升精神状态和工作效率。',
        coverImage: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=sleep%20health%20tips&size=1024x768',
        author: '睡眠专家',
        viewCount: 1876,
        publishDate: '2024-01-13',
      },
      {
        id: 4,
        title: '心理健康：应对压力的有效策略',
        summary: '学习应对压力的有效策略，维护心理健康，提高生活质量和幸福感。',
        coverImage: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=mental%20health%20stress%20management&size=1024x768',
        author: '心理医生',
        viewCount: 3456,
        publishDate: '2024-01-12',
      },
      {
        id: 5,
        title: '预防疾病：常见疾病的早期症状识别',
        summary: '了解常见疾病的早期症状，及时就医，提高治疗成功率，保护身体健康。',
        coverImage: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=disease%20prevention%20early%20symptoms&size=1024x768',
        author: '医学专家',
        viewCount: 4321,
        publishDate: '2024-01-11',
      },
      {
        id: 6,
        title: '营养补充：维生素和矿物质的重要性',
        summary: '了解维生素和矿物质对身体的重要性，合理补充营养，维持身体正常功能。',
        coverImage: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=vitamin%20mineral%20supplements&size=1024x768',
        author: '营养师',
        viewCount: 987,
        publishDate: '2024-01-10',
      },
    ];
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link 
          href={`/${lang}`} 
          className="inline-flex items-center text-gray-600 hover:text-green-600 transition-colors mb-8"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          <span>返回首页</span>
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            健康资讯文章
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            探索最新的健康资讯，获取专业的健康知识和生活建议
          </p>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div className="text-gray-600">
            共找到 <span className="font-semibold text-green-600">{articles.length}</span> 篇文章
          </div>
          <Link 
            href={`/${lang}/search`} 
            className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Search className="h-4 w-4 mr-2" />
            <span>搜索文章</span>
          </Link>
        </div>

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article: { id: number | string; title: string; summary: string; author: string; viewCount: number; publishDate: string; coverImage?: string }) => (
              <div 
                key={article.id} 
                className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={article.coverImage || 'https://neeko-copilot.bytedance.net/api/text2image?prompt=healthy%20lifestyle%20article%20cover&size=1024x768'} 
                    alt={article.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-gray-700">
                    {new Date(article.publishDate).toLocaleDateString('zh-CN')}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.summary}
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2 text-gray-500 text-sm">
                        <Eye className="h-4 w-4" />
                        <span>{article.viewCount} 阅读</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-500 text-sm">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(article.publishDate).toLocaleDateString('zh-CN')}</span>
                      </div>
                    </div>
                  </div>
                  <Link 
                    href={`/${lang}/articles/${article.id}`}
                    className="inline-flex items-center text-green-600 font-medium hover:text-green-700 transition-colors"
                  >
                    <span>阅读全文</span>
                    <ArrowLeft className="h-4 w-4 ml-2 rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              暂无文章
            </h2>
            <p className="text-gray-600 mb-8">
              目前还没有文章，请稍后再来查看。
            </p>
            <Link 
              href={`/${lang}`} 
              className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-full hover:bg-green-700 transition-colors"
            >
              <span>返回首页</span>
            </Link>
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <nav className="flex items-center space-x-2">
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled>
              上一页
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
              下一页
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}
