'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Activity, Apple, Brain, HeartPulse, Scale, Clock } from 'lucide-react';
import { useTranslations } from 'next-intl';

const ToolSection: React.FC = () => {
  const t = useTranslations('tool');
  
  const tools = [
    {
      icon: <HeartPulse className="h-6 w-6 text-red-600" />,
      title: t('healthAssessment'),
      description: t('healthAssessmentDesc'),
      link: "/tools/health-assessment",
      color: "from-red-500 to-orange-500",
    },
    {
      icon: <Apple className="h-6 w-6 text-green-600" />,
      title: t('dietPlan'),
      description: t('dietPlanDesc'),
      link: "/tools/health-assessment",
      color: "from-green-500 to-teal-500",
    },
    {
      icon: <Activity className="h-6 w-6 text-blue-600" />,
      title: t('exerciseTracking'),
      description: t('exerciseTrackingDesc'),
      link: "/tools/health-assessment",
      color: "from-blue-500 to-indigo-500",
    },
    {
      icon: <Scale className="h-6 w-6 text-purple-600" />,
      title: t('bmiCalculator'),
      description: t('bmiCalculatorDesc'),
      link: "/tools/health-assessment",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Brain className="h-6 w-6 text-amber-600" />,
      title: t('mentalHealthAssessment'),
      description: t('mentalHealthAssessmentDesc'),
      link: "/tools/health-assessment",
      color: "from-amber-500 to-yellow-500",
    },
    {
      icon: <Clock className="h-6 w-6 text-indigo-600" />,
      title: t('healthyRoutine'),
      description: t('healthyRoutineDesc'),
      link: "/tools/health-assessment",
      color: "from-indigo-500 to-blue-500",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-green-50 to-white">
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
          {tools.map((tool, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className={`h-2 bg-gradient-to-r ${tool.color}`}></div>
              <div className="p-8">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${tool.color} bg-opacity-10 flex items-center justify-center mb-6`}>
                  {tool.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {tool.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {tool.description}
                </p>
                <Link 
                  href={tool.link} 
                  className="inline-flex items-center text-gray-700 font-medium hover:text-green-600 transition-colors"
                >
                  <span>{t('useNow')}</span>
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link 
            href="/tools/health-assessment" 
            className="inline-flex items-center space-x-2 px-6 py-3 bg-green-600 text-white font-medium rounded-full hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <span>{t('viewAllTools')}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ToolSection;
