'use client';

import React, { useState } from 'react';
import { Search, Share2, Copy, CheckCircle, AlertCircle, Filter } from 'lucide-react';
import lang from '../lang.json';
import AdBanner from '@/components/AdBanner';

interface Rumor {
  id: number;
  rumor: string;
  truth: string;
  source: string;
  date: string;
  verified: boolean;
  category: string;
}

const RumorDebunking: React.FC = () => {
  const [locale, setLocale] = useState<'zh' | 'en'>('zh');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const t = lang[locale];

  const rumors: Rumor[] = [
    {
      id: 1,
      rumor: locale === 'zh' ? '喝醋可以软化血管' : 'Drinking vinegar can soften blood vessels',
      truth: locale === 'zh' 
        ? '这是一个常见的健康误区。醋的主要成分是醋酸，进入人体后会分解为水和二氧化碳，无法直接软化血管。软化血管需要综合的健康管理，包括合理饮食、适量运动和必要时的药物治疗。'
        : 'This is a common health misconception. The main component of vinegar is acetic acid, which breaks down into water and carbon dioxide when entering the human body and cannot directly soften blood vessels. Softening blood vessels requires comprehensive health management, including reasonable diet, moderate exercise, and medication when necessary.',
      source: locale === 'zh' ? '中国营养学会' : 'Chinese Nutrition Society',
      date: '2024-01-15',
      verified: true,
      category: 'nutrition',
    },
    {
      id: 2,
      rumor: locale === 'zh' ? '运动后立即喝水会导致水中毒' : 'Drinking water immediately after exercise causes water poisoning',
      truth: locale === 'zh'
        ? '这个说法不准确。运动后适量补充水分是必要的，但应避免一次性大量饮水。建议运动后分次小口饮水，每次150-200毫升，间隔15-20分钟。水中毒通常发生在短时间内摄入过多水分（超过4-5升），正常运动后的补水不会导致水中毒。'
        : 'This statement is inaccurate. It is necessary to replenish water in moderation after exercise, but avoid drinking a large amount of water at once. It is recommended to drink water in small sips after exercise, 150-200 ml each time, with an interval of 15-20 minutes. Water poisoning usually occurs when too much water is consumed in a short time (more than 4-5 liters), and normal post-exercise hydration will not cause water poisoning.',
      source: locale === 'zh' ? '运动医学专家' : 'Sports Medicine Expert',
      date: '2024-01-20',
      verified: true,
      category: 'fitness',
    },
    {
      id: 3,
      rumor: locale === 'zh' ? '吃素可以预防癌症' : 'Being vegetarian can prevent cancer',
      truth: locale === 'zh'
        ? '素食确实有助于降低某些癌症的风险，但并不能完全预防癌症。研究表明，素食者患结直肠癌的风险较低，但癌症的发生是多种因素综合作用的结果，包括遗传、环境、生活方式等。均衡饮食、保持健康体重、适量运动和戒烟限酒才是预防癌症的关键。'
        : 'Vegetarianism does help reduce the risk of certain cancers, but cannot completely prevent cancer. Studies show that vegetarians have a lower risk of colorectal cancer, but the occurrence of cancer is the result of the combined action of multiple factors, including genetics, environment, lifestyle, etc. A balanced diet, maintaining a healthy weight, moderate exercise, and quitting smoking and limiting alcohol are the keys to preventing cancer.',
      source: locale === 'zh' ? '世界卫生组织' : 'World Health Organization',
      date: '2024-02-01',
      verified: true,
      category: 'nutrition',
    },
    {
      id: 4,
      rumor: locale === 'zh' ? '熬夜后补觉可以弥补睡眠不足' : 'Making up for sleep deprivation by sleeping late can compensate for lack of sleep',
      truth: locale === 'zh'
        ? '这个说法不完全正确。虽然补觉可以缓解短期的疲劳，但无法完全弥补熬夜对身体造成的损害。长期不规律的睡眠会影响生物钟，导致内分泌紊乱、免疫力下降等问题。建议保持规律的作息时间，每天保证7-9小时的睡眠。'
        : 'This statement is not entirely correct. Although making up for sleep can relieve short-term fatigue, it cannot completely compensate for the damage caused by staying up late to the body. Long-term irregular sleep will affect the biological clock, leading to endocrine disorders, decreased immunity, and other problems. It is recommended to maintain a regular sleep schedule and ensure 7-9 hours of sleep every day.',
      source: locale === 'zh' ? '睡眠医学专家' : 'Sleep Medicine Expert',
      date: '2024-02-10',
      verified: true,
      category: 'lifestyle',
    },
    {
      id: 5,
      rumor: locale === 'zh' ? '喝咖啡会导致骨质疏松' : 'Drinking coffee causes osteoporosis',
      truth: locale === 'zh'
        ? '适量饮用咖啡不会导致骨质疏松。研究表明，每天饮用3-4杯咖啡对骨密度没有显著影响。咖啡因会增加钙的排泄，但只要保持充足的钙摄入（每天1000-1200毫克），适量饮用咖啡是安全的。骨质疏松的主要原因是钙摄入不足、维生素D缺乏、缺乏运动等。'
        : 'Drinking coffee in moderation will not cause osteoporosis. Studies show that drinking 3-4 cups of coffee a day has no significant effect on bone density. Caffeine increases calcium excretion, but as long as sufficient calcium intake is maintained (1000-1200 mg per day), drinking coffee in moderation is safe. The main causes of osteoporosis are insufficient calcium intake, lack of vitamin D, lack of exercise, etc.',
      source: locale === 'zh' ? '营养学专家' : 'Nutrition Expert',
      date: '2024-02-15',
      verified: true,
      category: 'nutrition',
    },
  ];

  const filteredRumors = rumors.filter(rumor => {
    const matchesSearch = rumor.rumor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        rumor.truth.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || rumor.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopy = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleShare = async (rumor: Rumor) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: locale === 'zh' ? '辟谣' : 'Rumor Debunking',
          text: `${t.rumor.rumor}：${rumor.rumor}\n${t.rumor.truth}：${rumor.truth}`,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Share failed:', err);
      }
    } else {
      handleCopy(`${t.rumor.rumor}：${rumor.rumor}\n${t.rumor.truth}：${rumor.truth}`, rumor.id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold">{t.rumor.title}</h1>
            <div className="flex space-x-2">
              <button
                onClick={() => setLocale('zh')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  locale === 'zh' ? 'bg-white text-green-600' : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                中文
              </button>
              <button
                onClick={() => setLocale('en')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  locale === 'en' ? 'bg-white text-green-600' : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                English
              </button>
            </div>
          </div>
          <p className="text-xl text-green-100 max-w-3xl">{t.rumor.subtitle}</p>
        </div>
      </div>

      {/* Top Ad Banner */}
      <div className="py-4 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdBanner position="rumor_top" />
        </div>
      </div>

      {/* Search and Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder={t.rumor.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <button className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors">
              {t.rumor.searchButton}
            </button>
          </div>

          <div className="mt-4 flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-500" />
            <div className="flex flex-wrap gap-2">
              {Object.entries(t.rumor.categories).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === key
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Rumor List */}
        <div className="space-y-6">
          {filteredRumors.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">{t.rumor.noResults}</p>
            </div>
          ) : (
            filteredRumors.map((rumor, index) => (
              <React.Fragment key={rumor.id}>
                <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        {rumor.verified ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <AlertCircle className="h-5 w-5 text-amber-600" />
                        )}
                        <span className="text-sm font-medium text-gray-600">
                          {rumor.verified ? t.rumor.verified : t.rumor.unverified}
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleShare(rumor)}
                          className="p-2 text-gray-500 hover:text-green-600 transition-colors"
                          title={t.rumor.share}
                        >
                          <Share2 className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleCopy(rumor.truth, rumor.id)}
                          className="p-2 text-gray-500 hover:text-green-600 transition-colors"
                          title={t.rumor.copy}
                        >
                          {copiedId === rumor.id ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : (
                            <Copy className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 bg-red-100 text-red-700 text-sm font-medium rounded-full mb-2">
                        {t.rumor.rumor}
                      </span>
                      <p className="text-lg font-medium text-gray-900">{rumor.rumor}</p>
                    </div>

                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full mb-2">
                        {t.rumor.truth}
                      </span>
                      <p className="text-gray-700">{rumor.truth}</p>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t">
                      <div className="flex items-center space-x-4">
                        <span>{t.rumor.source}：{rumor.source}</span>
                        <span>{t.rumor.date}：{rumor.date}</span>
                      </div>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
                        {t.rumor.categories[rumor.category as keyof typeof t.rumor.categories]}
                      </span>
                    </div>
                  </div>
                </div>
                {/* Middle Ad Banner after 2nd rumor */}
                {index === 1 && (
                  <div className="py-4 bg-white rounded-xl">
                    <AdBanner position="rumor_middle" />
                  </div>
                )}
              </React.Fragment>
            ))
          )}
        </div>
      </div>

      {/* Bottom Ad Banner */}
      <div className="py-8 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdBanner position="rumor_bottom" />
        </div>
      </div>
    </div>
  );
};

export default RumorDebunking;
