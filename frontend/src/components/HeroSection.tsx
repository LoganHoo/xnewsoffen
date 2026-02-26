import React from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, Activity, Apple, Brain, ChevronDown } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-700 rounded-full font-medium">
                <Heart className="h-4 w-4" />
                <span>你的个人健康旅程伙伴</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                掌控健康，<br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">
                  开启美好生活
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0">
                HealthPulse 提供专业的健康内容、实用的健康工具和活跃的健康社区，帮助你实现健康目标，拥有更美好的生活。
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                href="/tools/health-assessment" 
                className="px-8 py-4 bg-green-600 text-white font-medium rounded-full hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center space-x-2"
              >
                <span>开始健康评估</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link 
                href="/articles" 
                className="px-8 py-4 bg-white text-gray-800 font-medium rounded-full hover:bg-gray-50 transition-all duration-300 shadow-md hover:shadow-lg border border-gray-200"
              >
                浏览健康文章
              </Link>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start space-x-8 pt-4">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2">
                  <Activity className="h-6 w-6 text-green-600" />
                </div>
                <span className="text-sm text-gray-600">运动健身</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                  <Apple className="h-6 w-6 text-blue-600" />
                </div>
                <span className="text-sm text-gray-600">营养健康</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                  <Brain className="h-6 w-6 text-purple-600" />
                </div>
                <span className="text-sm text-gray-600">心理健康</span>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl blur-lg opacity-20 animate-pulse"></div>
            <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
              <img 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=healthy%20lifestyle%20people%20exercising%20and%20eating%20healthy%20food%20in%20a%20bright%20modern%20setting&image_size=landscape_16_9" 
                alt="健康生活方式" 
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
                    <p className="font-medium">加入 10,000+ 健康达人</p>
                    <p className="text-sm text-gray-300">一起开启健康旅程</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
          <span className="text-sm text-gray-600 mb-2">向下滚动</span>
          <ChevronDown className="h-5 w-5 text-gray-600" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
