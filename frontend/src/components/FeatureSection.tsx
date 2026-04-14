'use client';

import React from 'react';
import { BookOpen, Activity, Apple, Brain, Users, Award, ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

const FeatureSection: React.FC = () => {
  const t = useTranslations('feature');
  
  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-green-600" />,
      title: t('professionalContent'),
      description: t('professionalContentDesc'),
      color: "bg-green-50 border-green-200",
    },
    {
      icon: <Activity className="h-8 w-8 text-blue-600" />,
      title: t('practicalTools'),
      description: t('practicalToolsDesc'),
      color: "bg-blue-50 border-blue-200",
    },
    {
      icon: <Apple className="h-8 w-8 text-purple-600" />,
      title: t('personalizedDiet'),
      description: t('personalizedDietDesc'),
      color: "bg-purple-50 border-purple-200",
    },
    {
      icon: <Brain className="h-8 w-8 text-pink-600" />,
      title: t('mentalHealth'),
      description: t('mentalHealthDesc'),
      color: "bg-pink-50 border-pink-200",
    },
    {
      icon: <Users className="h-8 w-8 text-amber-600" />,
      title: t('activeCommunity'),
      description: t('activeCommunityDesc'),
      color: "bg-amber-50 border-amber-200",
    },
    {
      icon: <Award className="h-8 w-8 text-indigo-600" />,
      title: t('expertGuidance'),
      description: t('expertGuidanceDesc'),
      color: "bg-indigo-50 border-indigo-200",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('description')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`${feature.color} border rounded-xl p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
            >
              <div className="mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {feature.description}
              </p>
              <a 
                href="#" 
                className="inline-flex items-center text-gray-700 font-medium hover:text-green-600 transition-colors"
              >
                <span>{t('learnMore')}</span>
                <ChevronRight className="h-4 w-4 ml-2" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
