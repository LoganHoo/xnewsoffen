import React from 'react';
import Link from 'next/link';
import { ArrowRight, Heart } from 'lucide-react';
import { articleApi } from '@/lib/api';
import ArticleCard from '@/components/ArticleCard';
import ToolSection from '@/components/ToolSection';
import HeroSection from '@/components/HeroSection';
import FeatureSection from '@/components/FeatureSection';
import TestimonialSection from '@/components/TestimonialSection';
import NewsletterSection from '@/components/NewsletterSection';
import Navigation from '@/components/Navigation';
import AdBanner from '@/components/AdBanner';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  let articles = [];
  
  try {
    articles = await articleApi.getArticles();
  } catch (error) {
    console.error('Failed to fetch articles:', error);
    articles = [
      {
        id: 1,
        title: '健康饮食的重要性',
        summary: '了解如何通过健康饮食改善生活质量',
        coverImage: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=healthy%20food%20nutrition%20diet&size=800x600',
        author: '健康专家',
        viewCount: 1234,
        publishDate: '2024-01-01T00:00:00Z'
      },
      {
        id: 2,
        title: '日常运动的益处',
        summary: '探索适合不同年龄段的运动方式',
        coverImage: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop',
        author: '运动教练',
        viewCount: 987,
        publishDate: '2024-01-02T00:00:00Z'
      },
      {
        id: 3,
        title: '心理健康管理',
        summary: '学习如何保持良好的心理健康状态',
        coverImage: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=mental%20health%20wellness%20meditation&size=800x600',
        author: '心理专家',
        viewCount: 1567,
        publishDate: '2024-01-03T00:00:00Z'
      },
      {
        id: 4,
        title: '充足睡眠的好处',
        summary: '了解睡眠对身体健康的重要影响',
        coverImage: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=sleep%20rest%20bedroom%20relaxation&size=800x600',
        author: '睡眠专家',
        viewCount: 876,
        publishDate: '2024-01-04T00:00:00Z'
      },
      {
        id: 5,
        title: '压力管理技巧',
        summary: '掌握有效的压力缓解方法',
        coverImage: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=stress%20management%20relaxation%20techniques&size=800x600',
        author: '健康顾问',
        viewCount: 1123,
        publishDate: '2024-01-05T00:00:00Z'
      },
      {
        id: 6,
        title: '免疫系统增强',
        summary: '探索增强免疫力的自然方法',
        coverImage: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=immune%20system%20health%20vitamins&size=800x600',
        author: '营养学家',
        viewCount: 1345,
        publishDate: '2024-01-06T00:00:00Z'
      }
    ];
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Navigation />

      <HeroSection />

      <div className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdBanner slot="1234567890" className="mx-auto" format="horizontal" />
        </div>
      </div>

      <FeatureSection />

      <section className="py-20 bg-gradient-to-b from-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              健康文章精选集
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              浏览我们精心挑选的健康文章，获取专业的健康知识和实用建议，提升你的健康素养
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(0, 3).map((article: { id: number | string; title: string; summary: string; author: string; viewCount: number; publishDate: string; coverImage?: string }) => (
              <ArticleCard
                key={article.id}
                id={typeof article.id === 'string' ? parseInt(article.id) : article.id}
                title={article.title}
                summary={article.summary}
                coverImage={article.coverImage}
                author={article.author}
                viewCount={article.viewCount}
                publishDate={article.publishDate}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              href={`/${lang}/articles`} 
              className="inline-flex items-center space-x-2 px-6 py-3 bg-green-600 text-white font-medium rounded-full hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span>查看更多文章</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdBanner slot="1234567891" className="mx-auto" format="horizontal" />
        </div>
      </div>

      <ToolSection />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              最新健康资讯
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              了解最新的健康研究、趋势和专家观点
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(3, 6).map((article: { id: number | string; title: string; summary: string; author: string; viewCount: number; publishDate: string; coverImage?: string }) => (
              <ArticleCard
                key={article.id}
                id={typeof article.id === 'string' ? parseInt(article.id) : article.id}
                title={article.title}
                summary={article.summary}
                coverImage={article.coverImage}
                author={article.author}
                viewCount={article.viewCount}
                publishDate={article.publishDate}
              />
            ))}
          </div>
        </div>
      </section>

      <TestimonialSection />

      <div className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdBanner slot="1234567892" className="mx-auto" format="horizontal" />
        </div>
      </div>

      <NewsletterSection />

      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Heart className="h-6 w-6 text-green-400" />
                <span className="text-xl font-bold text-white">
                  HealthPulse
                </span>
              </div>
              <p className="text-gray-400 mb-6">
                你的个人健康旅程伙伴，提供专业的健康内容和实用的健康工具
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6">快速链接</h3>
              <ul className="space-y-3">
                <li><Link href={`/${lang}`} className="text-gray-400 hover:text-green-400 transition-colors">首页</Link></li>
                <li><Link href={`/${lang}/categories`} className="text-gray-400 hover:text-green-400 transition-colors">分类浏览</Link></li>
                <li><Link href={`/${lang}/search`} className="text-gray-400 hover:text-green-400 transition-colors">搜索内容</Link></li>
                <li><Link href={`/${lang}/rumor-debunking`} className="text-gray-400 hover:text-green-400 transition-colors">辟谣专区</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6">健康分类</h3>
              <ul className="space-y-3">
                <li><Link href={`/${lang}/categories/1`} className="text-gray-400 hover:text-green-400 transition-colors">营养健康</Link></li>
                <li><Link href={`/${lang}/categories/2`} className="text-gray-400 hover:text-green-400 transition-colors">运动健身</Link></li>
                <li><Link href={`/${lang}/categories/3`} className="text-gray-400 hover:text-green-400 transition-colors">心理健康</Link></li>
                <li><Link href={`/${lang}/categories/4`} className="text-gray-400 hover:text-green-400 transition-colors">慢性病管理</Link></li>
                <li><Link href={`/${lang}/categories/5`} className="text-gray-400 hover:text-green-400 transition-colors">生活方式</Link></li>
                <li><Link href={`/${lang}/categories/6`} className="text-gray-400 hover:text-green-400 transition-colors">健康科普</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6">联系我们</h3>
              <ul className="space-y-3">
                <li className="text-gray-400">邮箱：info@healthpulse.com</li>
                <li className="text-gray-400">电话：+86 123 4567 8910</li>
                <li className="text-gray-400">地址：北京市朝阳区健康大厦</li>
              </ul>
              <div className="mt-6">
                <h4 className="text-sm font-medium text-gray-400 mb-2">订阅健康资讯</h4>
                <div className="flex">
                  <input 
                    type="email" 
                    placeholder="你的邮箱地址" 
                    className="px-4 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 flex-1"
                  />
                  <button className="px-4 py-2 bg-green-600 text-white rounded-r-lg hover:bg-green-700 transition-colors">
                    订阅
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm mb-4 md:mb-0">
                © 2024 HealthPulse. 保留所有权利
              </p>
              <div className="flex space-x-6">
                <a href={`/${lang}/privacy`} className="text-gray-400 hover:text-green-400 text-sm transition-colors">隐私政策</a>
                <a href={`/${lang}/terms`} className="text-gray-400 hover:text-green-400 text-sm transition-colors">服务条款</a>
                <a href={`/${lang}/cookies`} className="text-gray-400 hover:text-green-400 text-sm transition-colors">Cookie政策</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
