'use client';

import { useState, useEffect } from 'react';
import { adminApi, Article } from '@/lib/admin-api';
import {
  FileText,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Languages,
  Sparkles
} from 'lucide-react';

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [perPage] = useState(10);

  useEffect(() => {
    loadArticles();
    loadCategories();
  }, [page, searchTerm, categoryFilter, statusFilter]);

  const loadArticles = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await adminApi.getArticles();
      setArticles(response.articles || []);
      setTotalPages(Math.ceil((response.articles?.length || 0) / perPage));
    } catch (err) {
      setError('加载文章失败');
      console.error('Failed to load articles:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await adminApi.getCategories();
      setCategories(response.categories || []);
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除这篇文章吗？')) return;
    
    try {
      await adminApi.deleteArticle(id);
      loadArticles();
    } catch (err) {
      setError('删除文章失败');
      console.error('Failed to delete article:', err);
    }
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await adminApi.updateArticle(id, { status });
      loadArticles();
    } catch (err) {
      setError('更新文章状态失败');
      console.error('Failed to update article status:', err);
    }
  };

  const handleTranslate = async (id: number | string) => {
    if (!confirm('确定要翻译这篇文章吗？')) return;

    try {
      setLoading(true);
      await adminApi.translateArticle(id, 'both');
      loadArticles();
      alert('翻译完成');
    } catch (err) {
      setError('翻译文章失败');
      console.error('Failed to translate article:', err);
      alert('翻译失败');
    } finally {
      setLoading(false);
    }
  };

  const handleRewrite = async (id: number | string) => {
    if (!confirm('确定要使用AI重写这篇文章吗？')) return;

    try {
      setLoading(true);
      await adminApi.rewriteArticle(id, 'zh');
      loadArticles();
      alert('AI重写完成');
    } catch (err) {
      setError('AI重写文章失败');
      console.error('Failed to rewrite article:', err);
      alert('AI重写失败');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">文章管理</h1>
        <p className="text-gray-600 mt-1">创建、编辑和管理文章</p>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              文章列表
            </h2>
            <div className="flex items-center space-x-4">
              <form onSubmit={handleSearch} className="flex-1 md:flex-none">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="搜索文章标题..."
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </form>
              <button
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center"
              >
                <Plus className="h-4 w-4 mr-2" />
                添加文章
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">筛选：</span>
            </div>
            <select
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="">所有分类</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name_zh}
                </option>
              ))}
            </select>
            <select
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="">所有状态</option>
              <option value="published">已发布</option>
              <option value="draft">草稿</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  标题
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  分类
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  作者
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  发布日期
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  状态
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {articles.map((article) => (
                <tr key={article.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {article.title_zh}
                        </div>
                        <div className="text-sm text-gray-500">
                          {article.title_en}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {article.category?.name_zh || '未分类'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {article.author || '未知'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {article.publishDate
                        ? new Date(article.publishDate).toLocaleDateString('zh-CN')
                        : '未设置'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${article.collection_status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {article.collection_status === 'completed' ? '已完成' : '待处理'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      className="text-blue-600 hover:text-blue-900 mr-3"
                      onClick={() => {/* 编辑文章 */}}
                      title="编辑"
                    >
                      <Edit className="h-4 w-4 inline" />
                    </button>
                    <button
                      className="text-purple-600 hover:text-purple-900 mr-3"
                      onClick={() => handleTranslate(article.id)}
                      title="翻译"
                    >
                      <Languages className="h-4 w-4 inline" />
                    </button>
                    <button
                      className="text-orange-600 hover:text-orange-900 mr-3"
                      onClick={() => handleRewrite(article.id)}
                      title="AI重写"
                    >
                      <Sparkles className="h-4 w-4 inline" />
                    </button>
                    <button
                      className={`text-${article.collection_status === 'completed' ? 'yellow' : 'green'}-600 hover:text-${article.collection_status === 'completed' ? 'yellow' : 'green'}-900 mr-3`}
                      onClick={() => handleStatusChange(article.id, article.collection_status === 'completed' ? 'pending' : 'completed')}
                      title={article.collection_status === 'completed' ? '标记为待处理' : '标记为已完成'}
                    >
                      {article.collection_status === 'completed' ? (
                        <X className="h-4 w-4 inline" />
                      ) : (
                        <Check className="h-4 w-4 inline" />
                      )}
                    </button>
                    <button
                      className="text-red-600 hover:text-red-900"
                      onClick={() => handleDelete(article.id)}
                      title="删除"
                    >
                      <Trash2 className="h-4 w-4 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {articles.length === 0 && (
            <div className="px-6 py-12 text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">没有文章</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm || categoryFilter || statusFilter
                  ? '没有符合条件的文章'
                  : '还没有添加任何文章'}
              </p>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-700">
            显示 {((page - 1) * perPage) + 1} 到 {Math.min(page * perPage, articles.length + (page - 1) * perPage)} 条，共 {articles.length + (page - 1) * perPage} 条
          </div>
          <div className="flex items-center space-x-2">
            <button
              className={`px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${page === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
            >
              <ChevronLeft className="h-4 w-4 inline" />
              上一页
            </button>
            <button
              className={`px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${page === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
            >
              下一页
              <ChevronRight className="h-4 w-4 inline ml-1" />
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <X className="h-5 w-5 text-red-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
