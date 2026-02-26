import Link from 'next/link';
import { ArrowLeft as ArrowLeftIcon, Eye as EyeIcon, User as UserIcon } from 'lucide-react';
import { categoryApi } from '@/lib/api';

export default async function CategoryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  let category = null;
  let articles = [];
  
  try {
    const { id } = await params;
    const categories = await categoryApi.getCategories();
    category = Array.isArray(categories) ? categories.find((cat: { id: number | string }) => cat.id.toString() === id.toString()) || null : null;
    
    if (category) {
      articles = await categoryApi.getArticlesByCategory(parseInt(id));
    }
  } catch (error) {
    const { id } = await params;
    console.error(`Failed to fetch category ${id}:`, error);
    // 使用模拟数据
    category = {
      id: id,
      name_zh: '示例分类',
      name_en: 'Example Category',
    };
    articles = [];
  }
  
  if (!category) {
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
                href="/categories" 
                className="px-4 py-2 bg-cyan-700 text-white rounded-lg 
                           hover:bg-cyan-800 hover:shadow-lg
                           focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2
                           transition-all duration-200
                           cursor-pointer"
                aria-label="返回分类列表"
              >
                <span className="flex items-center gap-2">
                  <ArrowLeftIcon className="w-5 h-5" />
                  返回分类列表
                </span>
              </Link>
            </div>
          </div>
        </header>
        
        <main id="main-content" className="max-w-7xl mx-auto px-4 py-8 pt-24">
          <div className="bg-white rounded-lg shadow text-center py-12">
            <h1 className="text-2xl mb-4 text-cyan-900">分类未找到</h1>
            <Link 
              href="/categories" 
              className="px-4 py-2 bg-cyan-700 text-white rounded-lg 
                         hover:bg-cyan-800 hover:shadow-lg
                         focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2
                         transition-all duration-200
                         cursor-pointer"
              aria-label="返回分类列表"
            >
              <span className="flex items-center gap-2 justify-center">
                <ArrowLeftIcon className="w-5 h-5" />
                返回分类列表
              </span>
            </Link>
          </div>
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
              href="/categories" 
              className="px-4 py-2 bg-cyan-700 text-white rounded-lg 
                         hover:bg-cyan-800 hover:shadow-lg
                         focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2
                         transition-all duration-200
                         cursor-pointer"
              aria-label="返回分类列表"
            >
              <span className="flex items-center gap-2">
                <ArrowLeftIcon className="w-5 h-5" />
                返回分类列表
              </span>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-cyan-900">{category.name_zh}</h1>
              <p className="text-gray-600">{category.name_en} - 找到 {articles.length} 篇文章</p>
            </div>
          </div>
        </div>
      </header>
      
      <main id="main-content" className="max-w-7xl mx-auto px-4 py-8 pt-24">
        {articles.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article: { id: number | string; title: string; summary: string; author: string; viewCount: number; publishDate: string; coverImage?: string }) => (
              <Link 
                key={article.id} 
                href={`/articles/${article.id}`}
                className="text-inherit no-underline"
              >
                <article className="bg-white rounded-lg shadow-md p-6 
                                  hover:shadow-xl hover:-translate-y-1
                                  focus:ring-2 focus:ring-cyan-500
                                  transition-all duration-300 cursor-pointer">
                  <h2 className="text-xl font-semibold text-cyan-900 mb-2">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 mb-4">{article.summary}</p>
                  <div className="text-sm text-gray-500">
                    <span className="flex items-center gap-2">
                      <EyeIcon className="w-4 h-4" />
                      {article.viewCount}
                    </span>
                    {article.author && (
                      <span className="ml-4 flex items-center gap-2">
                        <UserIcon className="w-4 h-4" />
                        {article.author}
                      </span>
                    )}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500">该分类暂无文章</p>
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