'use client';

import { useState, useEffect } from 'react';
import { adminApi, ArticleSource, CollectionTask } from '@/lib/admin-api';
import { 
  Database, 
  Plus, 
  Play, 
  Edit2, 
  Trash2,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw
} from 'lucide-react';

export default function CollectionPage() {
  const [sources, setSources] = useState<ArticleSource[]>([]);
  const [tasks, setTasks] = useState<CollectionTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSource, setEditingSource] = useState<ArticleSource | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    source_type: 'rss',
    config: '{}',
    is_active: true,
    collection_interval: 3600,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [sourcesData, tasksData] = await Promise.all([
        adminApi.getArticleSources(),
        adminApi.getCollectionTasks(),
      ]);
      setSources(sourcesData.sources);
      setTasks(tasksData.tasks);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCollect = async (id: number) => {
    try {
      await adminApi.collectFromSource(id);
      await loadData();
    } catch (error) {
      alert('采集失败: ' + (error instanceof Error ? error.message : '未知错误'));
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除这个采集源吗？')) return;
    
    try {
      await adminApi.deleteArticleSource(id);
      await loadData();
    } catch (error) {
      alert('删除失败: ' + (error instanceof Error ? error.message : '未知错误'));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const data = {
        ...formData,
        config: JSON.parse(formData.config),
      };

      if (editingSource) {
        await adminApi.updateArticleSource(editingSource.id, data);
      } else {
        await adminApi.createArticleSource(data);
      }

      setShowModal(false);
      setEditingSource(null);
      setFormData({
        name: '',
        url: '',
        source_type: 'rss',
        config: '{}',
        is_active: true,
        collection_interval: 3600,
      });
      await loadData();
    } catch (error) {
      alert('保存失败: ' + (error instanceof Error ? error.message : '未知错误'));
    }
  };

  const handleEdit = (source: ArticleSource) => {
    setEditingSource(source);
    setFormData({
      name: source.name,
      url: source.url,
      source_type: source.source_type,
      config: JSON.stringify(source.config || {}, null, 2),
      is_active: source.is_active,
      collection_interval: source.collection_interval,
    });
    setShowModal(true);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'running':
        return <RefreshCw className="h-4 w-4 text-blue-500 animate-spin" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">文章采集</h1>
          <p className="text-gray-600 mt-1">配置和管理文章采集源</p>
        </div>
        <button
          onClick={() => {
            setEditingSource(null);
            setFormData({
              name: '',
              url: '',
              source_type: 'rss',
              config: '{}',
              is_active: true,
              collection_interval: 3600,
            });
            setShowModal(true);
          }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-5 w-5 mr-2" />
          添加采集源
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <Database className="h-5 w-5 mr-2" />
                采集源列表
              </h2>
            </div>
            <div className="p-6">
              {sources.length === 0 ? (
                <p className="text-gray-500 text-center py-8">暂无采集源</p>
              ) : (
                <div className="space-y-4">
                  {sources.map((source) => (
                    <div key={source.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center">
                          <h3 className="font-medium text-gray-900">{source.name}</h3>
                          <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                            source.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {source.is_active ? '激活' : '停用'}
                          </span>
                          <span className="ml-2 px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                            {source.source_type.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1 truncate">{source.url}</p>
                        <div className="flex items-center mt-2 text-xs text-gray-500">
                          <Clock className="h-3 w-3 mr-1" />
                          {source.last_collection
                            ? `上次采集: ${new Date(source.last_collection).toLocaleString('zh-CN')}`
                            : '从未采集'}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {source.is_active && (
                          <button
                            onClick={() => handleCollect(source.id)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="立即采集"
                          >
                            <Play className="h-5 w-5" />
                          </button>
                        )}
                        <button
                          onClick={() => handleEdit(source)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="编辑"
                        >
                          <Edit2 className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(source.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="删除"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">采集任务历史</h2>
            </div>
            <div className="p-6">
              {tasks.length === 0 ? (
                <p className="text-gray-500 text-center py-8">暂无采集任务</p>
              ) : (
                <div className="space-y-3">
                  {tasks.slice(0, 10).map((task) => (
                    <div key={task.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          {getStatusIcon(task.status)}
                          <span className="ml-2 text-sm font-medium text-gray-900">
                            任务 #{task.id}
                          </span>
                        </div>
                        <span className="text-xs text-gray-600">
                          {task.articles_collected} 篇
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                        <span>{getStatusText(task.status)}</span>
                        <span>
                          {task.completed_at
                            ? new Date(task.completed_at).toLocaleString('zh-CN')
                            : '进行中'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingSource ? '编辑采集源' : '添加采集源'}
              </h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  名称
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="例如：健康资讯RSS"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL
                </label>
                <input
                  type="url"
                  required
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://example.com/feed"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  采集类型
                </label>
                <select
                  value={formData.source_type}
                  onChange={(e) => setFormData({ ...formData, source_type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="rss">RSS Feed</option>
                  <option value="api">API</option>
                  <option value="web">网页抓取</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  配置 (JSON)
                </label>
                <textarea
                  value={formData.config}
                  onChange={(e) => setFormData({ ...formData, config: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                  rows={6}
                  placeholder='{"headers": {"Authorization": "Bearer token"}}'
                />
                <p className="text-xs text-gray-500 mt-1">
                  对于网页抓取，请配置 article_selector 和 content_selector
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  采集间隔 (秒)
                </label>
                <input
                  type="number"
                  value={formData.collection_interval}
                  onChange={(e) => setFormData({ ...formData, collection_interval: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="60"
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900">
                  启用此采集源
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingSource(null);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingSource ? '更新' : '创建'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}