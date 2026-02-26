import React from 'react';
import { Send } from 'lucide-react';

const NewsletterSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            订阅健康资讯
          </h2>
          <p className="text-lg text-green-100 max-w-2xl mx-auto">
            定期获取最新的健康知识、实用建议和专家观点，开启你的健康旅程
          </p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-2xl mx-auto">
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-green-100 mb-1">
                  姓名
                </label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-green-200"
                  placeholder="请输入你的姓名"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-green-100 mb-1">
                  邮箱
                </label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-green-200"
                  placeholder="请输入你的邮箱"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-green-100 mb-2">
                你感兴趣的健康领域
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {['营养健康', '运动健身', '心理健康', '慢性病管理', '生活方式', '健康科普'].map((topic) => (
                  <label key={topic} className="flex items-center space-x-2 px-3 py-2 bg-white/10 rounded-lg cursor-pointer hover:bg-white/20 transition-colors">
                    <input type="checkbox" className="rounded text-green-400 focus:ring-green-400" />
                    <span className="text-sm">{topic}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <button 
              type="submit" 
              className="w-full py-3 bg-white text-green-600 font-medium rounded-lg hover:bg-green-50 transition-colors flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>立即订阅</span>
              <Send className="h-4 w-4" />
            </button>
            
            <p className="text-sm text-green-200 text-center">
              我们尊重你的隐私，不会向第三方分享你的信息
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
