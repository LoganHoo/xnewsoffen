'use client';

import { useState, useEffect } from 'react';
import { adminApi } from '@/lib/admin-api';
import { 
  Settings, 
  Save, 
  X, 
  Key, 
  Globe, 
  Server,
  AlertTriangle
} from 'lucide-react';

interface SystemSettings {
  site_name: string;
  site_description: string;
  default_language: string;
  time_zone: string;
  api_rate_limit: number;
  maintenance_mode: boolean;
}

interface ApiKeys {
  okx_api_key: string;
  okx_secret_key: string;
  okx_passphrase: string;
  redis_url: string;
  database_url: string;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<SystemSettings>({
    site_name: '健康资讯管理系统',
    site_description: '专业的健康资讯内容管理平台',
    default_language: 'zh-CN',
    time_zone: 'Asia/Shanghai',
    api_rate_limit: 1000,
    maintenance_mode: false
  });
  
  const [apiKeys, setApiKeys] = useState<ApiKeys>({
    okx_api_key: '',
    okx_secret_key: '',
    okx_passphrase: '',
    redis_url: '',
    database_url: ''
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('system');
  const [showApiKeys, setShowApiKeys] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      setError('');
      // 模拟加载设置
      // 实际项目中应该从API获取
      // const response = await adminApi.getSettings();
      // setSettings(response.settings);
      // setApiKeys(response.apiKeys);
      
      // 模拟API密钥数据
      setApiKeys({
        okx_api_key: '6ab376bb-eeac-49f7-a005-ccad73dff274',
        okx_secret_key: '••••••••••••••••••••••••••••••••••',
        okx_passphrase: '••••••••••••••••',
        redis_url: 'redis://49.233.10.199:6379/0',
        database_url: 'mysql://nextai:100200@49.233.10.199:3306/quantdb'
      });
      
      setLoading(false);
    } catch (err) {
      setError('加载设置失败');
      console.error('Failed to load settings:', err);
      setLoading(false);
    }
  };

  const handleSaveSettings = async () => {
    try {
      setError('');
      setSuccess('');
      // 模拟保存设置
      // 实际项目中应该调用API
      // await adminApi.updateSettings(settings);
      
      // 模拟延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('系统设置保存成功');
      
      // 3秒后清除成功消息
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('保存设置失败');
      console.error('Failed to save settings:', err);
    }
  };

  const handleSaveApiKeys = async () => {
    try {
      setError('');
      setSuccess('');
      // 模拟保存API密钥
      // 实际项目中应该调用API
      // await adminApi.updateApiKeys(apiKeys);
      
      // 模拟延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('API密钥保存成功');
      
      // 3秒后清除成功消息
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('保存API密钥失败');
      console.error('Failed to save API keys:', err);
    }
  };

  const handleSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type } = target;
    const checked = target.checked;
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleApiKeysChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setApiKeys(prev => ({
      ...prev,
      [name]: value
    }));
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
        <h1 className="text-3xl font-bold text-gray-900">系统设置</h1>
        <p className="text-gray-600 mt-1">配置系统参数和管理API密钥</p>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <Settings className="h-5 w-5 mr-2" />
            系统配置
          </h2>
        </div>

        <div className="border-b border-gray-200">
          <nav className="flex -mb-px space-x-8 px-6">
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'system' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              onClick={() => setActiveTab('system')}
            >
              基本设置
            </button>
            <button
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'api' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              onClick={() => setActiveTab('api')}
            >
              API密钥
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'system' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="site_name" className="block text-sm font-medium text-gray-700">
                    网站名称
                  </label>
                  <input
                    type="text"
                    id="site_name"
                    name="site_name"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    value={settings.site_name}
                    onChange={handleSettingsChange}
                  />
                </div>
                <div>
                  <label htmlFor="site_description" className="block text-sm font-medium text-gray-700">
                    网站描述
                  </label>
                  <input
                    type="text"
                    id="site_description"
                    name="site_description"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    value={settings.site_description}
                    onChange={handleSettingsChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="default_language" className="block text-sm font-medium text-gray-700">
                    默认语言
                  </label>
                  <select
                    id="default_language"
                    name="default_language"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    value={settings.default_language}
                    onChange={handleSettingsChange}
                  >
                    <option value="zh-CN">简体中文</option>
                    <option value="en-US">English</option>
                    <option value="ja-JP">日本語</option>
                    <option value="ko-KR">한국어</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="time_zone" className="block text-sm font-medium text-gray-700">
                    时区
                  </label>
                  <select
                    id="time_zone"
                    name="time_zone"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    value={settings.time_zone}
                    onChange={handleSettingsChange}
                  >
                    <option value="Asia/Shanghai">Asia/Shanghai (UTC+8)</option>
                    <option value="America/New_York">America/New_York (UTC-5)</option>
                    <option value="Europe/London">Europe/London (UTC+0)</option>
                    <option value="Asia/Tokyo">Asia/Tokyo (UTC+9)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="api_rate_limit" className="block text-sm font-medium text-gray-700">
                  API速率限制（每分钟请求数）
                </label>
                <input
                  type="number"
                  id="api_rate_limit"
                  name="api_rate_limit"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  value={settings.api_rate_limit}
                  onChange={handleSettingsChange}
                  min="10"
                  max="10000"
                />
              </div>

              <div className="flex items-center">
                <input
                  id="maintenance_mode"
                  name="maintenance_mode"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  checked={settings.maintenance_mode}
                  onChange={handleSettingsChange}
                />
                <label htmlFor="maintenance_mode" className="ml-2 block text-sm text-gray-900">
                  维护模式
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center"
                  onClick={() => {
                    setSettings({
                      site_name: '健康资讯管理系统',
                      site_description: '专业的健康资讯内容管理平台',
                      default_language: 'zh-CN',
                      time_zone: 'Asia/Shanghai',
                      api_rate_limit: 1000,
                      maintenance_mode: false
                    });
                  }}
                >
                  <X className="h-4 w-4 mr-2" />
                  重置
                </button>
                <button
                  type="button"
                  className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center"
                  onClick={handleSaveSettings}
                >
                  <Save className="h-4 w-4 mr-2" />
                  保存设置
                </button>
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="space-y-6">
              <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 flex">
                <div className="flex-shrink-0">
                  <AlertTriangle className="h-5 w-5 text-yellow-400" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-800">
                    API密钥是敏感信息，请妥善保管。不要在公共场合或日志中暴露这些密钥。
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="okx_api_key" className="block text-sm font-medium text-gray-700">
                    OKX API Key
                  </label>
                  <input
                    type="text"
                    id="okx_api_key"
                    name="okx_api_key"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    value={apiKeys.okx_api_key}
                    onChange={handleApiKeysChange}
                  />
                </div>
                <div>
                  <label htmlFor="okx_secret_key" className="block text-sm font-medium text-gray-700">
                    OKX Secret Key
                  </label>
                  <input
                    type={showApiKeys ? 'text' : 'password'}
                    id="okx_secret_key"
                    name="okx_secret_key"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    value={apiKeys.okx_secret_key}
                    onChange={handleApiKeysChange}
                  />
                </div>
                <div>
                  <label htmlFor="okx_passphrase" className="block text-sm font-medium text-gray-700">
                    OKX Passphrase
                  </label>
                  <input
                    type={showApiKeys ? 'text' : 'password'}
                    id="okx_passphrase"
                    name="okx_passphrase"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    value={apiKeys.okx_passphrase}
                    onChange={handleApiKeysChange}
                  />
                </div>
                <div>
                  <label htmlFor="redis_url" className="block text-sm font-medium text-gray-700">
                    Redis URL
                  </label>
                  <input
                    type="text"
                    id="redis_url"
                    name="redis_url"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    value={apiKeys.redis_url}
                    onChange={handleApiKeysChange}
                  />
                </div>
                <div>
                  <label htmlFor="database_url" className="block text-sm font-medium text-gray-700">
                    Database URL
                  </label>
                  <input
                    type={showApiKeys ? 'text' : 'password'}
                    id="database_url"
                    name="database_url"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    value={apiKeys.database_url}
                    onChange={handleApiKeysChange}
                  />
                </div>
              </div>

              <div className="flex items-center">
                <input
                  id="show_api_keys"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  checked={showApiKeys}
                  onChange={(e) => setShowApiKeys(e.target.checked)}
                />
                <label htmlFor="show_api_keys" className="ml-2 block text-sm text-gray-900">
                  显示API密钥
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center"
                  onClick={() => {
                    setApiKeys({
                      okx_api_key: '',
                      okx_secret_key: '',
                      okx_passphrase: '',
                      redis_url: '',
                      database_url: ''
                    });
                  }}
                >
                  <X className="h-4 w-4 mr-2" />
                  重置
                </button>
                <button
                  type="button"
                  className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center"
                  onClick={handleSaveApiKeys}
                >
                  <Save className="h-4 w-4 mr-2" />
                  保存API密钥
                </button>
              </div>
            </div>
          )}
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

      {success && (
        <div className="bg-green-50 border border-green-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <Save className="h-5 w-5 text-green-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-green-800">{success}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
