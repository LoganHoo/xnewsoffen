'use client';

import React, { useState } from 'react';
import { ArrowLeft, HeartPulse, Activity, Scale, Brain, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';

type HealthScore = {
  total: number;
  category: 'excellent' | 'good' | 'moderate' | 'needs-improvement';
  recommendations: string[];
  bgColor: string;
};

export default function HealthAssessmentPage({ params: { lang } }: { params: { lang: string } }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    height: '',
    weight: '',
    activityLevel: '',
    sleepHours: '',
    stressLevel: '',
    smoking: '',
    drinking: '',
    exerciseFrequency: '',
    diet: '',
  });
  const [result, setResult] = useState<HealthScore | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const calculateHealthScore = (): HealthScore => {
    let score = 100;
    const recommendations: string[] = [];

    const age = parseInt(formData.age);
    const height = parseFloat(formData.height) / 100;
    const weight = parseFloat(formData.weight);
    const bmi = weight / (height * height);

    if (bmi < 18.5 || bmi > 25) {
      score -= 15;
      recommendations.push('您的BMI指数不在正常范围内，建议调整饮食和运动');
    }

    if (formData.activityLevel === 'low') {
      score -= 10;
      recommendations.push('运动量不足，建议每周至少进行150分钟中等强度运动');
    } else if (formData.activityLevel === 'moderate') {
      score -= 5;
    }

    if (parseInt(formData.sleepHours) < 7) {
      score -= 10;
      recommendations.push('睡眠时间不足，建议保证每天7-8小时的睡眠');
    }

    if (formData.stressLevel === 'high') {
      score -= 15;
      recommendations.push('压力水平较高，建议尝试冥想、瑜伽等放松方法');
    } else if (formData.stressLevel === 'moderate') {
      score -= 5;
    }

    if (formData.smoking === 'yes') {
      score -= 20;
      recommendations.push('吸烟对健康危害极大，建议尽早戒烟');
    }

    if (formData.drinking === 'frequent') {
      score -= 15;
      recommendations.push('过度饮酒对健康有害，建议适量饮酒或戒酒');
    } else if (formData.drinking === 'moderate') {
      score -= 5;
    }

    if (formData.exerciseFrequency === 'never') {
      score -= 10;
      recommendations.push('缺乏运动，建议从每天散步开始，逐步增加运动量');
    }

    if (formData.diet === 'poor') {
      score -= 15;
      recommendations.push('饮食习惯需要改善，建议增加蔬菜水果摄入，减少高热量食物');
    } else if (formData.diet === 'average') {
      score -= 5;
    }

    if (age > 50) {
      score -= 5;
      recommendations.push('年龄增长，建议定期体检，关注慢性病预防');
    }

    let category: HealthScore['category'];
    if (score >= 85) {
      category = 'excellent';
    } else if (score >= 70) {
      category = 'good';
    } else if (score >= 50) {
      category = 'moderate';
    } else {
      category = 'needs-improvement';
    }

    let bgColor: string;
    switch (category) {
      case 'excellent':
        bgColor = 'bg-green-100';
        break;
      case 'good':
        bgColor = 'bg-blue-100';
        break;
      case 'moderate':
        bgColor = 'bg-yellow-100';
        break;
      case 'needs-improvement':
        bgColor = 'bg-red-100';
        break;
      default:
        bgColor = 'bg-gray-100';
    }

    return { 
      total: Math.max(0, score), 
      category, 
      recommendations,
      bgColor
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const healthScore = calculateHealthScore();
    setResult(healthScore);
    setStep(3);
  };

  const getCategoryInfo = (category: HealthScore['category']) => {
    switch (category) {
      case 'excellent':
        return {
          title: '健康状况优秀',
          description: '您的健康状况非常好，请继续保持良好的生活习惯！',
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          icon: <CheckCircle className="h-16 w-16 text-green-600" />
        };
      case 'good':
        return {
          title: '健康状况良好',
          description: '您的健康状况良好，还有提升空间',
          color: 'text-blue-600',
          bgColor: 'bg-blue-50',
          icon: <Activity className="h-16 w-16 text-blue-600" />
        };
      case 'moderate':
        return {
          title: '健康状况一般',
          description: '您的健康状况需要关注，建议改善生活习惯',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          icon: <AlertCircle className="h-16 w-16 text-yellow-600" />
        };
      case 'needs-improvement':
        return {
          title: '需要改善',
          description: '您的健康状况需要立即关注，建议咨询医生',
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          icon: <HeartPulse className="h-16 w-16 text-red-600" />
        };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link 
          href={`/${lang}`} 
          className="inline-flex items-center text-gray-600 hover:text-green-600 transition-colors mb-8"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          <span>返回首页</span>
        </Link>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-teal-600 p-8 text-white">
            <div className="flex items-center space-x-4">
              <HeartPulse className="h-12 w-12" />
              <div>
                <h1 className="text-3xl font-bold">健康评估</h1>
                <p className="text-green-100 mt-2">评估您的健康状况，了解潜在健康风险</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            {step === 1 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">基本信息</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">年龄</label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="请输入您的年龄"
                      min="1"
                      max="120"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">性别</label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    >
                      <option value="">请选择性别</option>
                      <option value="male">男</option>
                      <option value="female">女</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">身高 (cm)</label>
                      <input
                        type="number"
                        name="height"
                        value={formData.height}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="例如：175"
                        min="50"
                        max="250"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">体重 (kg)</label>
                      <input
                        type="number"
                        name="weight"
                        value={formData.weight}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="例如：70"
                        min="20"
                        max="300"
                        required
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full mt-8 px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                >
                  下一步
                </button>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">生活习惯</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">日常活动水平</label>
                    <select
                      name="activityLevel"
                      value={formData.activityLevel}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    >
                      <option value="">请选择活动水平</option>
                      <option value="low">低（久坐不动）</option>
                      <option value="moderate">中等（偶尔运动）</option>
                      <option value="high">高（经常运动）</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">平均睡眠时间（小时/天）</label>
                    <input
                      type="number"
                      name="sleepHours"
                      value={formData.sleepHours}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="例如：7"
                      min="0"
                      max="24"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">压力水平</label>
                    <select
                      name="stressLevel"
                      value={formData.stressLevel}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    >
                      <option value="">请选择压力水平</option>
                      <option value="low">低</option>
                      <option value="moderate">中等</option>
                      <option value="high">高</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">是否吸烟</label>
                    <select
                      name="smoking"
                      value={formData.smoking}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    >
                      <option value="">请选择</option>
                      <option value="no">不吸烟</option>
                      <option value="yes">吸烟</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">饮酒频率</label>
                    <select
                      name="drinking"
                      value={formData.drinking}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    >
                      <option value="">请选择饮酒频率</option>
                      <option value="never">从不</option>
                      <option value="moderate">偶尔</option>
                      <option value="frequent">经常</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">运动频率</label>
                    <select
                      name="exerciseFrequency"
                      value={formData.exerciseFrequency}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    >
                      <option value="">请选择运动频率</option>
                      <option value="never">从不</option>
                      <option value="1-2">每周1-2次</option>
                      <option value="3-4">每周3-4次</option>
                      <option value="5+">每周5次以上</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">饮食习惯</label>
                    <select
                      name="diet"
                      value={formData.diet}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    >
                      <option value="">请选择饮食习惯</option>
                      <option value="good">健康均衡</option>
                      <option value="average">一般</option>
                      <option value="poor">不健康</option>
                    </select>
                  </div>
                </div>

                <div className="flex space-x-4 mt-8">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    上一步
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                  >
                    提交评估
                  </button>
                </div>
              </form>
            )}

            {step === 3 && result && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">评估结果</h2>
                <div className={`${getCategoryInfo(result.category).bgColor} rounded-xl p-8 mb-6`}>
                  <div className="flex items-center justify-center mb-4">
                    {getCategoryInfo(result.category).icon}
                  </div>
                  <div className="text-center">
                    <div className={`text-6xl font-bold ${getCategoryInfo(result.category).color} mb-2`}>
                      {result.total}
                    </div>
                    <div className={`text-xl font-semibold ${getCategoryInfo(result.category).color} mb-2`}>
                      {getCategoryInfo(result.category).title}
                    </div>
                    <p className="text-gray-600">
                      {getCategoryInfo(result.category).description}
                    </p>
                  </div>
                </div>

                {result.recommendations.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">健康建议</h3>
                    <div className="space-y-3">
                      {result.recommendations.map((recommendation, index) => (
                        <div 
                          key={index}
                          className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg"
                        >
                          <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <p className="text-gray-700">{recommendation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex space-x-4 mt-8">
                  <button
                    onClick={() => {
                      setStep(1);
                      setResult(null);
                      setFormData({
                        age: '',
                        gender: '',
                        height: '',
                        weight: '',
                        activityLevel: '',
                        sleepHours: '',
                        stressLevel: '',
                        smoking: '',
                        drinking: '',
                        exerciseFrequency: '',
                        diet: '',
                      });
                    }}
                    className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    重新评估
                  </button>
                  <Link
                    href={`/${lang}`}
                    className="flex-1 px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors text-center"
                  >
                    返回首页
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>⚠️ 本评估仅供参考，不能替代专业医疗建议。如有健康问题，请咨询医生。</p>
        </div>
      </div>
    </div>
  );
}