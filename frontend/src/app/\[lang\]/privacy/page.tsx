import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Shield, Eye, Database, Lock } from 'lucide-react';

export default function PrivacyPolicyPage({ params: { lang } }: { params: { lang: string } }) {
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
            <Shield className="h-12 w-12 text-green-600 mr-4" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              隐私政策
            </h1>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              最后更新日期：2024年1月15日
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Eye className="h-6 w-6 text-green-600 mr-2" />
                信息收集
              </h2>
              <p className="text-gray-700 mb-4">
                HealthPulse 致力于保护您的隐私。我们收集的信息仅用于提供更好的服务体验。
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>个人基本信息（姓名、邮箱等）</li>
                <li>健康评估数据（仅在您主动提供时收集）</li>
                <li>使用统计信息（匿名化的访问数据）</li>
                <li>设备信息（用于优化显示效果）</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Database className="h-6 w-6 text-green-600 mr-2" />
                信息使用
              </h2>
              <p className="text-gray-700 mb-4">
                我们使用收集的信息来：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>提供个性化的健康建议和内容</li>
                <li>改进我们的服务和功能</li>
                <li>发送重要的服务通知</li>
                <li>分析使用趋势以优化用户体验</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Lock className="h-6 w-6 text-green-600 mr-2" />
                信息保护
              </h2>
              <p className="text-gray-700 mb-4">
                我们采取以下措施保护您的个人信息：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>使用加密技术保护数据传输</li>
                <li>限制员工对个人信息的访问权限</li>
                <li>定期进行安全审计和漏洞扫描</li>
                <li>遵守相关的数据保护法律法规</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                信息共享
              </h2>
              <p className="text-gray-700 mb-4">
                我们不会出售、出租或以其他方式向第三方披露您的个人信息，除非：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>获得您的明确同意</li>
                <li>法律要求或法律程序需要</li>
                <li>为了保护我们的权利和财产</li>
                <li>与可信的第三方服务提供商合作（在严格保密协议下）</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Cookie政策
              </h2>
              <p className="text-gray-700 mb-4">
                我们使用Cookie和类似技术来：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>记住您的登录状态</li>
                <li>记住您的偏好设置</li>
                <li>分析网站使用情况</li>
                <li>提供个性化内容</li>
              </ul>
              <p className="text-gray-700">
                您可以通过浏览器设置管理或禁用Cookie。请注意，禁用Cookie可能会影响某些功能的正常使用。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                您的权利
              </h2>
              <p className="text-gray-700 mb-4">
                您对自己的个人信息享有以下权利：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>访问我们持有的关于您的个人信息</li>
                <li>要求更正不准确的信息</li>
                <li>要求删除您的个人信息</li>
                <li>反对处理您的个人信息</li>
                <li>数据可携带性</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                联系我们
              </h2>
              <p className="text-gray-700">
                如果您对本隐私政策有任何疑问或关注，请通过以下方式联系我们：
              </p>
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <p className="text-gray-900 font-medium">
                  邮箱：privacy@healthpulse.com
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                政策更新
              </h2>
              <p className="text-gray-700">
                我们可能会不时更新本隐私政策。更新后的政策将在本页面发布，并标明最后更新日期。
                继续使用我们的服务即表示您同意更新后的政策。
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}