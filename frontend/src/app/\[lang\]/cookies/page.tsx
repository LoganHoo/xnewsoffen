import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Cookie, Info, CheckCircle, AlertTriangle } from 'lucide-react';

export default function CookiePolicyPage({ params: { lang } }: { params: { lang: string } }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Link 
          href={`/${lang}`} 
          className="inline-flex items-center text-green-600 hover:text-green-700 mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          返回首页
        </Link>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="flex items-center mb-8">
            <Cookie className="h-12 w-12 text-green-600 mr-4" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Cookie政策
            </h1>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              最后更新日期：2024年1月15日
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Info className="h-6 w-6 text-green-600 mr-2" />
                什么是Cookie？
              </h2>
              <p className="text-gray-700 mb-4">
                Cookie是存储在您设备上的小型文本文件，用于记录您的偏好设置并记住您的活动。
                当您再次访问我们的网站时，Cookie帮助我们识别您并提供个性化的体验。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
                我们如何使用Cookie
              </h2>
              <p className="text-gray-700 mb-4">
                HealthPulse 使用Cookie来：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>记住您的登录状态，让您保持登录</li>
                <li>记住您的偏好设置和语言选择</li>
                <li>分析网站使用情况，帮助我们改进服务</li>
                <li>提供个性化的内容和推荐</li>
                <li>跟踪网站性能和用户体验</li>
                <li>防止欺诈和提高安全性</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                我们使用的Cookie类型
              </h2>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <h3 className="font-bold text-gray-900 mb-2">必要Cookie</h3>
                  <p className="text-gray-700">
                    这些Cookie对于网站的基本功能是必需的，没有它们网站无法正常工作。
                  </p>
                  <ul className="list-disc list-inside text-gray-700 ml-4 mt-2">
                    <li>用户认证和登录</li>
                    <li>安全令牌管理</li>
                    <li>购物车或会话状态</li>
                  </ul>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-bold text-gray-900 mb-2">性能Cookie</h3>
                  <p className="text-gray-700">
                    这些Cookie帮助我们了解用户如何使用我们的网站，以便我们能够改进性能。
                  </p>
                  <ul className="list-disc list-inside text-gray-700 ml-4 mt-2">
                    <li>页面访问统计</li>
                    <li>用户行为分析</li>
                    <li>错误报告和监控</li>
                  </ul>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <h3 className="font-bold text-gray-900 mb-2">功能Cookie</h3>
                  <p className="text-gray-700">
                    这些Cookie使我们能够记住您所做的选择，并提供增强的功能。
                  </p>
                  <ul className="list-disc list-inside text-gray-700 ml-4 mt-2">
                    <li>语言偏好设置</li>
                    <li>主题和显示设置</li>
                    <li>个性化内容推荐</li>
                  </ul>
                </div>

                <div className="p-4 bg-amber-50 rounded-lg">
                  <h3 className="font-bold text-gray-900 mb-2">营销Cookie</h3>
                  <p className="text-gray-700">
                    这些Cookie用于跟踪您的访问习惯，以便我们可以向您提供相关的广告和内容。
                  </p>
                  <ul className="list-disc list-inside text-gray-700 ml-4 mt-2">
                    <li>广告效果跟踪</li>
                    <li>第三方服务集成</li>
                    <li>社交媒体功能</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <AlertTriangle className="h-6 w-6 text-amber-600 mr-2" />
                第三方Cookie
              </h2>
              <p className="text-gray-700 mb-4">
                我们的服务可能使用第三方服务，这些服务可能使用自己的Cookie：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Google Analytics - 用于网站分析</li>
                <li>社交媒体插件 - 用于社交分享功能</li>
                <li>内容分发网络 - 用于内容推荐</li>
                <li>广告服务提供商 - 用于广告展示</li>
              </ul>
              <p className="text-gray-700 mt-4">
                您可以在这些第三方的网站上找到其Cookie政策的详细信息。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                管理Cookie
              </h2>
              <p className="text-gray-700 mb-4">
                您可以通过以下方式管理Cookie偏好：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>通过浏览器设置接受或拒绝Cookie</li>
                <li>删除已存储的Cookie</li>
                <li>设置浏览器在每次访问时询问Cookie权限</li>
                <li>阻止来自特定网站的Cookie</li>
                <li>使用浏览器的隐私浏览模式</li>
              </ul>
              <div className="mt-4 p-4 bg-amber-50 rounded-lg">
                <p className="text-gray-900 font-medium">
                  注意：禁用Cookie可能会影响网站的某些功能，如登录、个性化内容和某些交互功能。
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Cookie的有效期
              </h2>
              <p className="text-gray-700 mb-4">
                不同类型的Cookie有不同的有效期：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>会话Cookie</strong>：在您关闭浏览器时过期</li>
                <li><strong>持久Cookie</strong>：在设定的日期后过期（通常为30天到1年）</li>
                <li><strong>第三方Cookie</strong>：根据第三方政策的有效期</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                您的Cookie权利
              </h2>
              <p className="text-gray-700 mb-4">
                您对Cookie享有以下权利：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>了解我们使用的Cookie类型</li>
                <li>同意或拒绝Cookie的使用</li>
                <li>随时撤回您的同意</li>
                <li>要求删除您的个人数据</li>
                <li>对Cookie的使用提出异议</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Cookie政策更新
              </h2>
              <p className="text-gray-700">
                我们可能会不时更新本Cookie政策。更新后的政策将在本页面发布，并标明最后更新日期。
                继续使用我们的服务即表示您同意更新后的政策。
                重大变更将通过适当方式通知用户。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                联系我们
              </h2>
              <p className="text-gray-700">
                如果您对本Cookie政策有任何疑问或关注，请通过以下方式联系我们：
              </p>
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <p className="text-gray-900 font-medium">
                  邮箱：cookies@healthpulse.com
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}