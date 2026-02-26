'use client';

import { useState, useEffect } from 'react';
import { adminApi, AdPosition, Advertisement } from '@/lib/admin-api';
import { 
  Layout, 
  Plus, 
  Edit2, 
  Trash2,
  Eye,
  MousePointer,
  Calendar
} from 'lucide-react';

export default function AdsPage() {
  const [positions, setPositions] = useState<AdPosition[]>([]);
  const [advertisements, setAdvertisements] = useState<Advertisement[]>([]);
  const [loading, setLoading] = useState(true);
  const [showPositionModal, setShowPositionModal] = useState(false);
  const [showAdModal, setShowAdModal] = useState(false);
  const [editingPosition, setEditingPosition] = useState<AdPosition | null>(null);
  const [editingAd, setEditingAd] = useState<Advertisement | null>(null);
  const [selectedPosition, setSelectedPosition] = useState<number | null>(null);
  
  const [positionForm, setPositionForm] = useState({
    name: '',
    slug: '',
    description: '',
    position_type: 'banner',
    width: null as number | null,
    height: null as number | null,
    is_active: true,
  });

  const [adForm, setAdForm] = useState({
    position_id: 0,
    title: '',
    ad_code: '',
    image_url: '',
    link_url: '',
    start_date: '',
    end_date: '',
    priority: 0,
    is_active: true,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [positionsData, adsData] = await Promise.all([
        adminApi.getAdPositions(),
        adminApi.getAdvertisements(),
      ]);
      setPositions(positionsData.positions);
      setAdvertisements(adsData.advertisements);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePosition = async (id: number) => {
    if (!confirm('确定要删除这个广告位吗？')) return;
    
    try {
      await adminApi.deleteAdPosition(id);
      await loadData();
    } catch (error) {
      alert('删除失败: ' + (error instanceof Error ? error.message : '未知错误'));
    }
  };

  const handleDeleteAd = async (id: number) => {
    if (!confirm('确定要删除这个广告吗？')) return;
    
    try {
      await adminApi.deleteAdvertisement(id);
      await loadData();
    } catch (error) {
      alert('删除失败: ' + (error instanceof Error ? error.message : '未知错误'));
    }
  };

  const handlePositionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingPosition) {
        await adminApi.updateAdPosition(editingPosition.id, positionForm);
      } else {
        await adminApi.createAdPosition(positionForm);
      }

      setShowPositionModal(false);
      setEditingPosition(null);
      setPositionForm({
        name: '',
        slug: '',
        description: '',
        position_type: 'banner',
        width: null,
        height: null,
        is_active: true,
      });
      await loadData();
    } catch (error) {
      alert('保存失败: ' + (error instanceof Error ? error.message : '未知错误'));
    }
  };

  const handleAdSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const data = {
        ...adForm,
        start_date: adForm.start_date || null,
        end_date: adForm.end_date || null,
      };

      if (editingAd) {
        await adminApi.updateAdvertisement(editingAd.id, data);
      } else {
        await adminApi.createAdvertisement(data);
      }

      setShowAdModal(false);
      setEditingAd(null);
      setAdForm({
        position_id: 0,
        title: '',
        ad_code: '',
        image_url: '',
        link_url: '',
        start_date: '',
        end_date: '',
        priority: 0,
        is_active: true,
      });
      await loadData();
    } catch (error) {
      alert('保存失败: ' + (error instanceof Error ? error.message : '未知错误'));
    }
  };

  const handleEditPosition = (position: AdPosition) => {
    setEditingPosition(position);
    setPositionForm({
      name: position.name,
      slug: position.slug,
      description: position.description,
      position_type: position.position_type,
      width: position.width,
      height: position.height,
      is_active: position.is_active,
    });
    setShowPositionModal(true);
  };

  const handleEditAd = (ad: Advertisement) => {
    setEditingAd(ad);
    setAdForm({
      position_id: ad.position_id,
      title: ad.title,
      ad_code: ad.ad_code,
      image_url: ad.image_url,
      link_url: ad.link_url,
      start_date: ad.start_date ? ad.start_date.split('T')[0] : '',
      end_date: ad.end_date ? ad.end_date.split('T')[0] : '',
      priority: ad.priority,
      is_active: ad.is_active,
    });
    setShowAdModal(true);
  };

  const getAdsByPosition = (positionId: number) => {
    return advertisements.filter(ad => ad.position_id === positionId);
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
          <h1 className="text-3xl font-bold text-gray-900">广告管理</h1>
          <p className="text-gray-600 mt-1">管理广告位和广告代码</p>
        </div>
        <div className="space-x-2">
          <button
            onClick={() => {
              setEditingPosition(null);
              setPositionForm({
                name: '',
                slug: '',
                description: '',
                position_type: 'banner',
                width: null,
                height: null,
                is_active: true,
              });
              setShowPositionModal(true);
            }}
            className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            添加广告位
          </button>
          <button
            onClick={() => {
              if (positions.length === 0) {
                alert('请先创建广告位');
                return;
              }
              setEditingAd(null);
              setAdForm({
                position_id: positions[0].id,
                title: '',
                ad_code: '',
                image_url: '',
                link_url: '',
                start_date: '',
                end_date: '',
                priority: 0,
                is_active: true,
              });
              setShowAdModal(true);
            }}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            添加广告
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {positions.map((position) => {
          const positionAds = getAdsByPosition(position.id);
          return (
            <div key={position.id} className="bg-white rounded-lg shadow border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Layout className="h-5 w-5 text-purple-600 mr-2" />
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">{position.name}</h2>
                      <p className="text-sm text-gray-600">{position.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      position.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {position.is_active ? '激活' : '停用'}
                    </span>
                    <button
                      onClick={() => handleEditPosition(position)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="编辑"
                    >
                      <Edit2 className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDeletePosition(position.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="删除"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                {position.width && position.height && (
                  <div className="mt-2 text-sm text-gray-500">
                    尺寸: {position.width} x {position.height}
                  </div>
                )}
              </div>
              <div className="p-6">
                {positionAds.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">暂无广告</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {positionAds.map((ad) => (
                      <div key={ad.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900">{ad.title || '无标题'}</h3>
                            <div className="flex items-center mt-1 text-xs text-gray-500">
                              <Calendar className="h-3 w-3 mr-1" />
                              {ad.start_date && ad.end_date
                                ? `${ad.start_date} - ${ad.end_date}`
                                : '永久有效'}
                            </div>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              ad.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                            }`}>
                              {ad.is_active ? '激活' : '停用'}
                            </span>
                            <button
                              onClick={() => handleEditAd(ad)}
                              className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                              title="编辑"
                            >
                              <Edit2 className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteAd(ad.id)}
                              className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                              title="删除"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                        
                        {ad.image_url && (
                          <div className="mb-3">
                            <img
                              src={ad.image_url}
                              alt={ad.title || '广告图片'}
                              className="w-full h-32 object-cover rounded"
                            />
                          </div>
                        )}
                        
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center">
                            <Eye className="h-3 w-3 mr-1" />
                            {ad.impression_count} 次展示
                          </div>
                          <div className="flex items-center">
                            <MousePointer className="h-3 w-3 mr-1" />
                            {ad.click_count} 次点击
                          </div>
                          <div className="text-gray-900 font-medium">
                            优先级: {ad.priority}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {positions.length === 0 && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-12 text-center">
            <Layout className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">暂无广告位</h3>
            <p className="text-gray-600 mb-4">创建广告位以开始管理广告</p>
            <button
              onClick={() => {
                setEditingPosition(null);
                setPositionForm({
                  name: '',
                  slug: '',
                  description: '',
                  position_type: 'banner',
                  width: null,
                  height: null,
                  is_active: true,
                });
                setShowPositionModal(true);
              }}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              创建第一个广告位
            </button>
          </div>
        )}
      </div>

      {showPositionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingPosition ? '编辑广告位' : '添加广告位'}
              </h2>
            </div>
            <form onSubmit={handlePositionSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  名称
                </label>
                <input
                  type="text"
                  required
                  value={positionForm.name}
                  onChange={(e) => setPositionForm({ ...positionForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="例如：首页横幅"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL别名
                </label>
                <input
                  type="text"
                  required
                  value={positionForm.slug}
                  onChange={(e) => setPositionForm({ ...positionForm, slug: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="例如：home-banner"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  描述
                </label>
                <input
                  type="text"
                  value={positionForm.description}
                  onChange={(e) => setPositionForm({ ...positionForm, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="广告位的描述"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  位置类型
                </label>
                <select
                  value={positionForm.position_type}
                  onChange={(e) => setPositionForm({ ...positionForm, position_type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="banner">横幅</option>
                  <option value="sidebar">侧边栏</option>
                  <option value="footer">页脚</option>
                  <option value="popup">弹窗</option>
                  <option value="in-article">文章内</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    宽度
                  </label>
                  <input
                    type="number"
                    value={positionForm.width || ''}
                    onChange={(e) => setPositionForm({ ...positionForm, width: e.target.value ? parseInt(e.target.value) : null })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="例如：728"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    高度
                  </label>
                  <input
                    type="number"
                    value={positionForm.height || ''}
                    onChange={(e) => setPositionForm({ ...positionForm, height: e.target.value ? parseInt(e.target.value) : null })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="例如：90"
                  />
                </div>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="position_active"
                  checked={positionForm.is_active}
                  onChange={(e) => setPositionForm({ ...positionForm, is_active: e.target.checked })}
                  className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                />
                <label htmlFor="position_active" className="ml-2 block text-sm text-gray-900">
                  启用此广告位
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowPositionModal(false);
                    setEditingPosition(null);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  {editingPosition ? '更新' : '创建'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAdModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingAd ? '编辑广告' : '添加广告'}
              </h2>
            </div>
            <form onSubmit={handleAdSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  广告位
                </label>
                <select
                  required
                  value={adForm.position_id}
                  onChange={(e) => setAdForm({ ...adForm, position_id: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {positions.map((position) => (
                    <option key={position.id} value={position.id}>
                      {position.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  标题
                </label>
                <input
                  type="text"
                  value={adForm.title}
                  onChange={(e) => setAdForm({ ...adForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="广告标题"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  广告代码
                </label>
                <textarea
                  required
                  value={adForm.ad_code}
                  onChange={(e) => setAdForm({ ...adForm, ad_code: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                  rows={4}
                  placeholder="<script>...</script> 或 <img>..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  图片URL
                </label>
                <input
                  type="url"
                  value={adForm.image_url}
                  onChange={(e) => setAdForm({ ...adForm, image_url: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://example.com/ad-image.jpg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  链接URL
                </label>
                <input
                  type="url"
                  value={adForm.link_url}
                  onChange={(e) => setAdForm({ ...adForm, link_url: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://example.com"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    开始日期
                  </label>
                  <input
                    type="date"
                    value={adForm.start_date}
                    onChange={(e) => setAdForm({ ...adForm, start_date: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    结束日期
                  </label>
                  <input
                    type="date"
                    value={adForm.end_date}
                    onChange={(e) => setAdForm({ ...adForm, end_date: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  优先级
                </label>
                <input
                  type="number"
                  value={adForm.priority}
                  onChange={(e) => setAdForm({ ...adForm, priority: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                />
                <p className="text-xs text-gray-500 mt-1">数值越大，优先级越高</p>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="ad_active"
                  checked={adForm.is_active}
                  onChange={(e) => setAdForm({ ...adForm, is_active: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="ad_active" className="ml-2 block text-sm text-gray-900">
                  启用此广告
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAdModal(false);
                    setEditingAd(null);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingAd ? '更新' : '创建'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}