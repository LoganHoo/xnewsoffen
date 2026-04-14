'use client';

import React from 'react';
import { Star, Quote } from 'lucide-react';
import { useTranslations } from 'next-intl';

const TestimonialSection: React.FC = () => {
  const t = useTranslations('testimonial');
  
  const testimonials = [
    {
      id: 1,
      name: 'Zhang Ming',
      role: t('fitnessInstructor'),
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20asian%20male%20fitness%20instructor&image_size=square',
      quote: t('fitnessInstructorQuote'),
      rating: 5,
    },
    {
      id: 2,
      name: 'Li Na',
      role: t('nutritionist'),
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20asian%20female%20nutritionist&image_size=square',
      quote: t('nutritionistQuote'),
      rating: 5,
    },
    {
      id: 3,
      name: 'Wang Qiang',
      role: t('softwareEngineer'),
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20asian%20male%20software%20engineer&image_size=square',
      quote: t('softwareEngineerQuote'),
      rating: 4,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('description')}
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
