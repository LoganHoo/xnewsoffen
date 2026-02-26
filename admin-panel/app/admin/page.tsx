'use client';

import { useState, useEffect } from 'react';
import { adminApi, Article, Category, ArticleSource, CollectionTask, Advertisement } from '@/lib/admin-api';
import { 
  FileText, 
  FolderOpen, 
  Database, 
  Layout, 
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Play
} from 'lucide-react';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    articles: 0,
    categories: 0,
    sources: 0,
    ads: 0,
  });
  const [recentTasks, setRecentTasks] = useState<CollectionTask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [articles, categories, sources, ads, tasks] = await Promise.all([
        adminApi.getArticles(),
        adminApi.getCategories(),
        adminApi.getArticleSources(),
        adminApi.getAdvertisements(),
        adminApi.getCollectionTasks(),
      ]);

      setStats({
        articles: articles.articles.length,
        categories: categories.categories.length,
        sources: sources.sources.length,
        ads: ads.advertisements.length,
      });

      setRecentTasks(tasks.tasks.slice(0, 5));
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'running':
        return <Play className="h-5 w-5 text-blue-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    const statusMap: Record<string, string> = {
      completed: '已完成',
      failed: '失败',
      running: '运行中',
      pending: '等待中',
    };
    return statusMap[status] || status;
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
        <h1 className="text-3xl font-bold text-gray-900">仪表板</h1>
        <p className="text-gray-600 mt-1">系统概览和实时数据</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">文章总数</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.articles}</p>
            </div>
            <FileText className="h-12 w-12 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">分类数量</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.categories}</p>
            </div>
            <FolderOpen className="h-12 w-12 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">采集源</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.sources}</p>
            </div>
            <Database className="h-12 w-12 text-purple-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">广告数量</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.ads}</p>
            </div>
            <Layout className="h-12 w-12 text-orange-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              快速操作
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <a
              href="/admin/articles"
              className="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <FileText className="h-6 w-6 text-blue-600 mr-4" />
              <div>
                <p className="font-medium text-gray-900">管理文章</p>
                <p className="text-sm text-gray-600">创建、编辑和删除文章</p>
              </div>
            </a>

            <a
              href="/admin/collection"
              className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
            >
              <Database className="h-6 w-6 text-green-600 mr-4" />
              <div>
                <p className="font-medium text-gray-900">文章采集</p>
                <p className="text-sm text-gray-600">配置和执行文章采集任务</p>
              </div>
            </a>

            <a
              href="/admin/ads"
              className="flex items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
            >
              <Layout className="h-6 w-6 text-purple-600 mr-4" />
              <div>
                <p className="font-medium text-gray-900">广告管理</p>
                <p className="text-sm text-gray-600">管理广告位和广告代码</p>
              </div>
            </a>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              最近采集任务
            </h2>
          </div>
          <div className="p-6">
            {recentTasks.length === 0 ? (
              <p className="text-gray-500 text-center py-8">暂无采集任务</p>
            ) : (
              <div className="space-y-4">
                {recentTasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      {getStatusIcon(task.status)}
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">
                          任务 #{task.id}
                        </p>
                        <p className="text-xs text-gray-600">
                          {task.articles_collected} 篇文章
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        {getStatusText(task.status)}
                      </p>
                      <p className="text-xs text-gray-600">
                        {task.completed_at
                          ? new Date(task.completed_at).toLocaleString('zh-CN')
                          : '进行中'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}