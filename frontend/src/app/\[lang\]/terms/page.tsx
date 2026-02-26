import React from 'react';
import Link from 'next/link';
import { ArrowLeft, FileText, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

export default function TermsOfServicePage({ params: { lang } }: { params: { lang: string } }) {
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
            <FileText className="h-12 w-12 text-green-600 mr-4" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              服务条款
            </h1>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              最后更新日期：2024年1月15日
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
                接受条款
              </h2>
              <p className="text-gray-700 mb-4">
                通过访问和使用 HealthPulse 服务，您同意遵守这些服务条款。
                如果您不同意这些条款，请不要使用我们的服务。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                服务描述
              </h2>
              <p className="text-gray-700 mb-4">
                HealthPulse 提供以下服务：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>健康内容浏览和阅读</li>
                <li>健康评估工具和计算器</li>
                <li>个性化健康建议</li>
                <li>健康社区互动功能</li>
                <li>相关健康资讯和新闻</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                用户责任
              </h2>
              <p className="text-gray-700 mb-4">
                作为 HealthPulse 用户，您同意：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>提供准确、真实的信息</li>
                <li>维护账户安全，不与他人共享密码</li>
                <li>遵守所有适用的法律法规</li>
                <li>尊重其他用户和社区成员</li>
                <li>不滥用或干扰服务运行</li>
                <li>对您的活动和行为负责</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <AlertCircle className="h-6 w-6 text-amber-600 mr-2" />
                禁止行为
              </h2>
              <p className="text-gray-700 mb-4">
                以下行为被严格禁止：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>发布虚假、误导性或有害信息</li>
                <li>骚扰、威胁或侮辱其他用户</li>
                <li>侵犯他人知识产权或隐私</li>
                <li>传播病毒、恶意软件或其他有害代码</li>
                <li>未经授权访问或使用他人账户</li>
                <li>利用服务进行欺诈或非法活动</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                知识产权
              </h2>
              <p className="text-gray-700 mb-4">
                HealthPulse 及其内容、功能和外观均受知识产权法保护。
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>所有内容、商标、服务标志均为 HealthPulse 财产</li>
                <li>未经明确许可，不得复制、修改或分发</li>
                <li>用户提交的内容保留其知识产权</li>
                <li>使用服务不授予任何知识产权许可</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                免责声明
              </h2>
              <p className="text-gray-700 mb-4">
                HealthPulse 提供的信息仅供参考，不构成专业医疗建议。
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>内容仅供参考目的，不应替代专业医疗建议</li>
                <li>我们不保证信息的准确性、完整性或时效性</li>
                <li>使用任何信息前，请咨询合格的专业人士</li>
                <li>我们对因使用信息造成的任何损失不承担责任</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <XCircle className="h-6 w-6 text-red-600 mr-2" />
                服务变更和终止
              </h2>
              <p className="text-gray-700 mb-4">
                我们保留随时修改或终止服务的权利，恕不另行通知。
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>我们可能随时更新或修改服务</li>
                <li>我们可能暂停或终止服务</li>
                <li>我们不对服务中断或终止承担责任</li>
                <li>重要变更将通过适当方式通知用户</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                责任限制
              </h2>
              <p className="text-gray-700 mb-4">
                在法律允许的最大范围内，HealthPulse 不对以下情况承担责任：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>服务的间接或附带损害</li>
                <li>使用或无法使用服务导致的损失</li>
                <li>通过服务访问的任何内容或材料</li>
                <li>第三方行为或内容</li>
                <li>超出我们控制范围的技术问题</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                争议解决
              </h2>
              <p className="text-gray-700 mb-4">
                如果您对这些服务条款有任何争议，请通过以下方式解决：
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>首先通过邮件联系我们寻求友好解决</li>
                <li>如果无法友好解决，可寻求调解</li>
                <li>争议受适用法律管辖</li>
                <li>任何法律行动应在争议发生后一年内提出</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                适用法律
              </h2>
              <p className="text-gray-700">
                这些服务条款受中华人民共和国法律管辖。
                任何争议应提交至有管辖权的法院解决。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                联系我们
              </h2>
              <p className="text-gray-700">
                如果您对这些服务条款有任何疑问，请通过以下方式联系我们：
              </p>
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <p className="text-gray-900 font-medium">
                  邮箱：legal@healthpulse.com
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                条款更新
              </h2>
              <p className="text-gray-700">
                我们可能会不时更新这些服务条款。更新后的条款将在本页面发布，并标明最后更新日期。
                继续使用我们的服务即表示您同意更新后的条款。
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}