'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, Activity, Apple, Brain, ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';

const HeroSection: React.FC = () => {
  const t = useTranslations('hero');
  
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-accent-50 dark:from-slate-900 dark:to-slate-800 pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary-300 dark:bg-primary-500 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-accent-300 dark:bg-accent-500 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-purple-300 dark:bg-purple-500 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-full font-medium">
                <Heart className="h-4 w-4" />
                <span>{t('tagline')}</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                {t('mainTitle').split('\n')[0]}<br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-500">
                  {t('mainTitle').split('\n')[1]}
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-xl mx-auto lg:mx-0">
                {t('description')}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                href="/tools/health-assessment" 
                className="px-8 py-4 bg-primary-500 text-white font-medium rounded-full hover:bg-primary-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center space-x-2"
              >
                <span>{t('startAssessment')}</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link 
                href="/articles" 
                className="px-8 py-4 bg-white dark:bg-slate-800 text-gray-800 dark:text-gray-200 font-medium rounded-full hover:bg-gray-50 dark:hover:bg-slate-700 transition-all duration-300 shadow-md hover:shadow-lg border border-gray-200 dark:border-slate-600"
              >
                {t('browseArticles')}
              </Link>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start space-x-8 pt-4">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/50 rounded-full flex items-center justify-center mb-2">
                  <Activity className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">{t('fitness')}</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/50 rounded-full flex items-center justify-center mb-2">
                  <Apple className="h-6 w-6 text-accent-600 dark:text-accent-400" />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">{t('nutrition')}</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mb-2">
                  <Brain className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">{t('mentalHealth')}</span>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary-400 to-accent-500 rounded-2xl blur-lg opacity-20 animate-pulse"></div>
            <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl overflow-hidden">
              <img 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=healthy%20lifestyle%20people%20exercising%20and%20eating%20healthy%20food%20in%20a%20bright%20modern%20setting&image_size=landscape_16_9" 
                alt="Healthy Lifestyle" 
                className="w-full h-auto rounded-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8">
                <div className="flex items-center space-x-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <img 
                        key={i}
                        src={`https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20healthy%20person%20${i}&image_size=square`} 
                        alt={`User ${i}`} 
                        className="w-10 h-10 rounded-full border-2 border-white"
                      />
                    ))}
                  </div>
                  <div className="text-white">
                    <p className="font-medium">{t('joinCommunity')}</p>
                    <p className="text-sm text-gray-300">{t('communityTagline')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
          <span className="text-sm text-gray-600 dark:text-gray-400 mb-2">{t('scrollDown')}</span>
          <ChevronDown className="h-5 w-5 text-gray-600 dark:text-gray-400" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
