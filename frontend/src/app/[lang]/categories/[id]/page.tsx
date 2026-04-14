import Link from 'next/link';
import { ArrowLeft as ArrowLeftIcon, Eye as EyeIcon, User as UserIcon, Calendar } from 'lucide-react';
import { categoryApi } from '@/lib/api';
import AdBanner from '@/components/AdBanner';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ArticleImage from '@/components/ArticleImage';

export default async function CategoryDetailPage({ params, searchParams }: { params: Promise<{ lang: string; id: string }>; searchParams: Promise<{ page?: string }> }) {
  const { lang, id } = await params;
  const { page = '1' } = await searchParams;
  const currentPage = parseInt(page);
  const articlesPerPage = 20;
  
  let category = null;
  let articles = [];
  let totalArticles = 0;
  let hasMore = false;
  
  try {
    const categories = await categoryApi.getCategories();
    category = Array.isArray(categories) ? categories.find((cat: { id: number | string }) => cat.id.toString() === id.toString()) || null : null;
    
    if (category) {
      const result = await categoryApi.getArticlesByCategory(parseInt(id), articlesPerPage, currentPage);
      articles = result.articles;
      totalArticles = result.total;
      hasMore = result.hasMore;
    }
  } catch (error) {
    console.error(`Failed to fetch category ${id}:`, error);
    category = {
      id: id,
      name_zh: '示例分类',
      name_en: 'Example Category',
    };
    articles = [];
  }
  
  if (!category) {
    return (
      <div className="min-h-screen bg-primary-50 dark:bg-slate-900 flex flex-col">
        <Navigation />
        
        <main className="flex-1 max-w-7xl mx-auto px-4 py-8 pt-24">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow text-center py-12 border border-gray-100 dark:border-slate-700">
            <h1 className="text-2xl mb-4 text-gray-900 dark:text-white">分类未找到</h1>
            <Link 
              href={`/${lang}/categories`} 
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-lg 
                         hover:bg-primary-600 hover:shadow-lg
                         focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                         transition-all duration-200 cursor-pointer"
              aria-label="返回分类列表"
            >
              <ArrowLeftIcon className="w-5 h-5" />
              返回分类列表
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
          <AdBanner position="category_top" />
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 pt-20">
        <div className="mb-8">
          <Link 
            href={`/${lang}/categories`} 
            className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 mb-4 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            返回分类列表
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{category.name_zh}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">{category.name_en} - 找到 {totalArticles} 篇文章</p>
        </div>

        <div className="flex justify-center mb-8">
          <AdBanner position="category_sidebar" />
        </div>

        {articles.length > 0 ? (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article: { id: number | string; title: string; summary: string; author: string; viewCount: number; publishDate: string; coverImage?: string }) => (
                <Link 
                  key={article.id} 
                  href={`/${lang}/articles/${article.id}`}
                  className="text-inherit no-underline"
                >
                  <article className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden 
                                    hover:shadow-xl hover:-translate-y-1
                                    focus:ring-2 focus:ring-primary-500
                                    transition-all duration-300 cursor-pointer
                                    border border-gray-100 dark:border-slate-700">
                    <div className="relative h-48 overflow-hidden">
                      <ArticleImage 
                        src={article.coverImage} 
                        alt={article.title} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                        {new Date(article.publishDate).toLocaleDateString('zh-CN')}
                      </div>
                    </div>
                    <div className="p-6">
                      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                        {article.title}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">{article.summary}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <EyeIcon className="w-4 h-4" />
                          {article.viewCount}
                        </span>
                        {article.author && (
                          <span className="flex items-center gap-1">
                            <UserIcon className="w-4 h-4" />
                            {article.author}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
            
            <div className="py-8 bg-white dark:bg-slate-800 my-8 rounded-lg shadow-md border border-gray-100 dark:border-slate-700">
              <AdBanner position="category_bottom" />
            </div>
            
            {totalArticles > articlesPerPage && (
              <div className="flex justify-center items-center gap-4 mt-8">
                <Link 
                  href={`/${lang}/categories/${id}?page=${currentPage - 1}`}
                  className={`px-6 py-3 rounded-lg transition-all duration-200 ${
                    currentPage === 1 
                      ? 'bg-gray-200 dark:bg-slate-700 text-gray-400 dark:text-slate-500 cursor-not-allowed' 
                      : 'bg-primary-500 text-white hover:bg-primary-600 hover:shadow-lg'
                  }`}
                  aria-disabled={currentPage === 1}
                >
                  上一页
                </Link>
                <span className="text-gray-600 dark:text-gray-400">
                  第 {currentPage} 页
                </span>
                <Link 
                  href={`/${lang}/categories/${id}?page=${currentPage + 1}`}
                  className={`px-6 py-3 rounded-lg transition-all duration-200 ${
                    !hasMore 
                      ? 'bg-gray-200 dark:bg-slate-700 text-gray-400 dark:text-slate-500 cursor-not-allowed' 
                      : 'bg-primary-500 text-white hover:bg-primary-600 hover:shadow-lg'
                  }`}
                  aria-disabled={!hasMore}
                >
                  下一页
                </Link>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg shadow border border-gray-100 dark:border-slate-700">
            <p className="text-gray-500 dark:text-gray-400">该分类暂无文章</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
