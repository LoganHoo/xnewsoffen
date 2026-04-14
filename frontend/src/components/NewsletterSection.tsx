'use client';

import React, { useState } from 'react';
import { Send, Check, AlertCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface FormData {
  name: string;
  email: string;
  topics: string[];
}

const NewsletterSection: React.FC = () => {
  const t = useTranslations('newsletter');
  
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    topics: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const topicOptions = [
    { key: 'nutritionHealth', label: t('nutritionHealth') },
    { key: 'fitness', label: t('fitness') },
    { key: 'mentalHealth', label: t('mentalHealth') },
    { key: 'chronicDisease', label: t('chronicDisease') },
    { key: 'lifestyle', label: t('lifestyle') },
    { key: 'healthScience', label: t('healthScience') }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTopicChange = (topicKey: string) => {
    setFormData(prev => ({
      ...prev,
      topics: prev.topics.includes(topicKey)
        ? prev.topics.filter(t => t !== topicKey)
        : [...prev.topics, topicKey]
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      setErrorMessage(t('nameRequired') || '请输入您的姓名');
      return false;
    }
    if (!formData.email.trim()) {
      setErrorMessage(t('emailRequired') || '请输入您的邮箱');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage(t('emailInvalid') || '请输入有效的邮箱地址');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          topics: formData.topics,
          subscribedAt: new Date().toISOString()
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', topics: [] });
      } else {
        const data = await response.json();
        setSubmitStatus('error');
        setErrorMessage(data.message || t('submitError') || '订阅失败，请稍后重试');
      }
    } catch {
      setSubmitStatus('error');
      setErrorMessage(t('submitError') || '订阅失败，请稍后重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-green-100 max-w-2xl mx-auto">
            {t('description')}
          </p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-2xl mx-auto">
          {submitStatus === 'success' ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="h-8 w-8 text-green-800" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('subscribeSuccess') || '订阅成功！'}</h3>
              <p className="text-green-100 mb-4">{t('subscribeSuccessMessage') || '感谢您的订阅，我们会定期向您发送健康资讯。'}</p>
              <button
                onClick={() => setSubmitStatus('idle')}
                className="px-6 py-2 bg-white text-green-600 font-medium rounded-lg hover:bg-green-50 transition-colors"
              >
                {t('subscribeAgain') || '再次订阅'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-green-100 mb-1">
                    {t('name')}
                  </label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-green-200"
                    placeholder={t('namePlaceholder')}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-green-100 mb-1">
                    {t('email')}
                  </label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-green-200"
                    placeholder={t('emailPlaceholder')}
                    disabled={isSubmitting}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-green-100 mb-2">
                  {t('interestTopics')}
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {topicOptions.map((topic) => (
                    <label key={topic.key} className="flex items-center space-x-2 px-3 py-2 bg-white/10 rounded-lg cursor-pointer hover:bg-white/20 transition-colors">
                      <input 
                        type="checkbox" 
                        className="rounded text-green-400 focus:ring-green-400"
                        checked={formData.topics.includes(topic.key)}
                        onChange={() => handleTopicChange(topic.key)}
                        disabled={isSubmitting}
                      />
                      <span className="text-sm">{topic.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {submitStatus === 'error' && (
                <div className="flex items-center space-x-2 text-red-200 bg-red-500/20 p-3 rounded-lg">
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                  <span className="text-sm">{errorMessage}</span>
                </div>
              )}
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-3 bg-white text-green-600 font-medium rounded-lg hover:bg-green-50 transition-colors flex items-center justify-center space-x-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
                    <span>{t('submitting') || '提交中...'}</span>
                  </>
                ) : (
                  <>
                    <span>{t('subscribeNow')}</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
              
              <p className="text-sm text-green-200 text-center">
                {t('privacyNote')}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
