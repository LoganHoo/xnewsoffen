import Link from 'next/link';
import { categoryApi } from '@/lib/api';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AdBanner from '@/components/AdBanner';
import { Metadata } from 'next';
import { getHomeMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...getHomeMetadata(lang),
    title: lang === 'zh' ? '分类浏览 - 健康脉搏' : 'Categories - HealthPulse',
    description: lang === 'zh' 
      ? '浏览健康脉搏的所有分类，包括营养健康、运动健身、心理健康、疾病预防和健康科技'
      : 'Browse all HealthPulse categories including nutrition, fitness, mental health, disease prevention and health technology',
  };
}

export default async function CategoriesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  let categories = [];
  
  try {
    categories = await categoryApi.getCategories();
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    categories = [
      { id: 1, name_zh: '营养健康', name_en: 'Nutrition Health' },
      { id: 2, name_zh: '运动健身', name_en: 'Fitness & Exercise' },
      { id: 3, name_zh: '心理健康', name_en: 'Mental Health' },
      { id: 4, name_zh: '疾病预防', name_en: 'Disease Prevention' },
      { id: 5, name_zh: '健康科技', name_en: 'Health Technology' },
    ];
  }
  
  return (
    <div className="min-h-screen bg-primary-50 dark:bg-slate-900 flex flex-col">
      <Navigation />
      
      <div className="bg-white dark:bg-slate-800 py-4 border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4">
          <AdBanner position="category_top" />
        </div>
      </div>
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8 pt-20">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">分类浏览</h1>
            <p className="text-gray-600 dark:text-gray-400">找到 {categories.length} 个分类</p>
          </div>

          <div className="flex justify-center mb-12">
            <AdBanner position="category_sidebar" />
          </div>

          {categories.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {categories.map((category: { id: number | string; name_zh: string; name_en: string }) => (
                <Link 
                  key={category.id} 
                  href={`/${lang}/categories/${category.id}`}
                  className="text-inherit no-underline"
                >
                  <article className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 
                                    hover:shadow-xl hover:-translate-y-1
                                    focus:ring-2 focus:ring-primary-500
                                    transition-all duration-300 cursor-pointer
                                    border border-gray-100 dark:border-slate-700">
                    <h2 className="text-2xl font-semibold text-primary-700 dark:text-primary-400 mb-2">
                      {category.name_zh}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{category.name_en}</p>
                    <div className="text-sm text-primary-600 dark:text-primary-400 font-medium hover:text-primary-800 dark:hover:text-primary-300 transition-colors">
                      浏览文章 →
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg shadow border border-gray-100 dark:border-slate-700">
              <p className="text-gray-500 dark:text-gray-400">暂无分类</p>
            </div>
          )}

          <div className="py-8 bg-white dark:bg-slate-800 my-8 rounded-lg shadow-md border border-gray-100 dark:border-slate-700">
            <AdBanner position="category_bottom" />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
