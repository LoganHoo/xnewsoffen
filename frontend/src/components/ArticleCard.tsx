import React from 'react';
import { ArrowRight, Eye, Calendar } from 'lucide-react';

interface ArticleCardProps {
  id: number;
  title: string;
  summary: string;
  coverImage?: string;
  author?: string;
  viewCount: number;
  publishDate: string;
}

const ArticleCard: React.FC<ArticleCardProps> = ({
  id,
  title,
  summary,
  coverImage,
  author,
  viewCount,
  publishDate,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={coverImage || 'https://neeko-copilot.bytedance.net/api/text2image?prompt=healthy%20lifestyle%20article%20cover&size=1024x768'} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-gray-700">
          {new Date(publishDate).toLocaleDateString('zh-CN')}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-3">
          {summary}
        </p>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-gray-500 text-sm">
              <Eye className="h-4 w-4" />
              <span>{viewCount} 阅读</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-500 text-sm">
              <Calendar className="h-4 w-4" />
              <span>{new Date(publishDate).toLocaleDateString('zh-CN')}</span>
            </div>
          </div>
        </div>
        <a 
          href={`/articles/${id}`} 
          className="inline-flex items-center text-green-600 font-medium hover:text-green-700 transition-colors"
        >
          <span>阅读全文</span>
          <ArrowRight className="h-4 w-4 ml-2" />
        </a>
      </div>
    </div>
  );
};

export default ArticleCard;
