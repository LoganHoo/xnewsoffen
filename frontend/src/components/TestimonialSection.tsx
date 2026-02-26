import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialSection: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: '张明',
      role: '健身教练',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20asian%20male%20fitness%20instructor&image_size=square',
      quote: 'HealthPulse 的健康工具非常实用，特别是运动追踪功能，帮助我更好地指导学员进行训练。平台的内容也很专业，是我获取健康知识的重要来源。',
      rating: 5,
    },
    {
      id: 2,
      name: '李娜',
      role: '营养师',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20asian%20female%20nutritionist&image_size=square',
      quote: '作为一名营养师，我经常向客户推荐 HealthPulse 的饮食计划生成器。它能够根据客户的具体需求生成个性化的饮食方案，非常方便实用。',
      rating: 5,
    },
    {
      id: 3,
      name: '王强',
      role: '软件工程师',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20asian%20male%20software%20engineer&image_size=square',
      quote: '工作压力大，经常熬夜，我的健康状况一度很差。通过 HealthPulse 的健康评估和作息调整建议，我的身体状况有了明显改善，精力也更充沛了。',
      rating: 4,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            用户怎么说
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            听听我们的用户分享他们使用 HealthPulse 后的真实感受和健康变化
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="bg-white rounded-xl shadow-md p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              <div className="mb-6">
                <Quote className="h-8 w-8 text-green-200 mb-4" />
                <p className="text-gray-600 italic">
                  {testimonial.quote}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
