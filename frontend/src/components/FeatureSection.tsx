import React from 'react';
import { BookOpen, Activity, Apple, Brain, Users, Award, ChevronRight } from 'lucide-react';

const FeatureSection: React.FC = () => {
  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-green-600" />,
      title: "专业健康内容",
      description: "由健康专家撰写的高质量文章和指南，涵盖营养、运动、心理健康等多个领域",
      color: "bg-green-50 border-green-200",
    },
    {
      icon: <Activity className="h-8 w-8 text-blue-600" />,
      title: "实用健康工具",
      description: "健康评估、饮食计划、运动追踪等多种工具，帮助你监测和改善健康状况",
      color: "bg-blue-50 border-blue-200",
    },
    {
      icon: <Apple className="h-8 w-8 text-purple-600" />,
      title: "个性化饮食计划",
      description: "根据你的健康目标和饮食偏好，生成定制化的饮食计划和食谱推荐",
      color: "bg-purple-50 border-purple-200",
    },
    {
      icon: <Brain className="h-8 w-8 text-pink-600" />,
      title: "心理健康支持",
      description: "提供心理健康评估、压力管理技巧和情绪调节方法，全方位关注你的健康",
      color: "bg-pink-50 border-pink-200",
    },
    {
      icon: <Users className="h-8 w-8 text-amber-600" />,
      title: "活跃健康社区",
      description: "加入健康挑战、参与问答讨论、分享个人经验，与其他健康爱好者互动",
      color: "bg-amber-50 border-amber-200",
    },
    {
      icon: <Award className="h-8 w-8 text-indigo-600" />,
      title: "专家指导",
      description: "获取健康领域专家的专业建议和指导，解决你的健康疑问",
      color: "bg-indigo-50 border-indigo-200",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            为什么选择 HealthPulse
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            我们提供全方位的健康管理解决方案，帮助你实现健康目标，拥有更美好的生活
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
                <span>了解更多</span>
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
