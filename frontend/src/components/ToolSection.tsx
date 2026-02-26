import React from 'react';
import Link from 'next/link';
import { ArrowRight, Activity, Apple, Brain, HeartPulse, Scale, Clock } from 'lucide-react';

const ToolSection: React.FC = () => {
  const tools = [
    {
      icon: <HeartPulse className="h-6 w-6 text-red-600" />,
      title: "健康评估",
      description: "评估你的健康状况，了解潜在健康风险",
      link: "/tools/health-assessment",
      color: "from-red-500 to-orange-500",
    },
    {
      icon: <Apple className="h-6 w-6 text-green-600" />,
      title: "饮食计划",
      description: "根据你的健康目标生成个性化饮食计划",
      link: "/tools/health-assessment",
      color: "from-green-500 to-teal-500",
    },
    {
      icon: <Activity className="h-6 w-6 text-blue-600" />,
      title: "运动追踪",
      description: "记录和分析你的运动数据，优化运动效果",
      link: "/tools/health-assessment",
      color: "from-blue-500 to-indigo-500",
    },
    {
      icon: <Scale className="h-6 w-6 text-purple-600" />,
      title: "BMI计算器",
      description: "计算你的身体质量指数，了解体重状况",
      link: "/tools/health-assessment",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Brain className="h-6 w-6 text-amber-600" />,
      title: "心理健康评估",
      description: "评估你的心理健康状况，获取专业建议",
      link: "/tools/health-assessment",
      color: "from-amber-500 to-yellow-500",
    },
    {
      icon: <Clock className="h-6 w-6 text-indigo-600" />,
      title: "健康作息",
      description: "优化你的作息时间，提高睡眠质量",
      link: "/tools/health-assessment",
      color: "from-indigo-500 to-blue-500",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            实用健康工具
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            利用我们的健康工具，监测健康数据，制定健康计划，实现健康目标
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
                  <span>立即使用</span>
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
            <span>查看全部工具</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ToolSection;
