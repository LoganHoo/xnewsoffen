import Link from 'next/link';
import { ArrowLeft as ArrowLeftIcon, Tag as TagIcon } from 'lucide-react';
import { categoryApi } from '@/lib/api';

export default async function CategoriesPage() {
  let categories = [];
  
  try {
    categories = await categoryApi.getCategories();
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    // 使用模拟数据
    categories = [
      { id: 1, name_zh: '营养健康', name_en: 'Nutrition Health' },
      { id: 2, name_zh: '运动健身', name_en: 'Fitness & Exercise' },
      { id: 3, name_zh: '心理健康', name_en: 'Mental Health' },
      { id: 4, name_zh: '慢性病管理', name_en: 'Chronic Disease Management' },
      { id: 5, name_zh: '生活方式', name_en: 'Lifestyle' },
      { id: 6, name_zh: '健康科普', name_en: 'Health Science' },
    ];
  }
  
  return (
    <div className="min-h-screen bg-cyan-50">
      {/* Skip Link for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
      >
        跳转到主要内容
      </a>

      {/* Navigation */}
      <header className="bg-white shadow fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link 
              href="/" 
              className="px-4 py-2 bg-cyan-700 text-white rounded-lg 
                         hover:bg-cyan-800 hover:shadow-lg
                         focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2
                         transition-all duration-200
                         cursor-pointer"
              aria-label="返回首页"
            >
              <span className="flex items-center gap-2">
                <ArrowLeftIcon className="w-5 h-5" />
                返回首页
              </span>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-cyan-900">分类浏览</h1>
              <p className="text-gray-600">找到 {categories.length} 个分类</p>
            </div>
          </div>
        </div>
      </header>
      
      <main id="main-content" className="max-w-7xl mx-auto px-4 py-8 pt-24">
        {categories.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category: { id: number | string; name_zh: string; name_en: string }) => (
              <Link 
                key={category.id} 
                href={`/categories/${category.id}`}
                className="text-inherit no-underline"
              >
                <article className="bg-white rounded-lg shadow-md p-6 
                                  hover:shadow-xl hover:-translate-y-1
                                  focus:ring-2 focus:ring-cyan-500
                                  transition-all duration-300 cursor-pointer">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-cyan-100 rounded-full">
                      <TagIcon className="w-6 h-6 text-cyan-700" />
                    </div>
                    <h2 className="text-2xl font-semibold text-cyan-900">
                      {category.name_zh}
                    </h2>
                  </div>
                  <p className="text-gray-600 mb-4">{category.name_en}</p>
                  <div className="text-sm text-cyan-700 font-medium hover:text-cyan-800 transition-colors">
                    浏览文章 →
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500">暂无分类</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <p className="text-center text-gray-600">
            © 2026 健康资讯头条. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}