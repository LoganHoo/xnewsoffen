'use client';

import React, { useState } from 'react';
import { ArrowLeft, HeartPulse, Activity, CheckCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

type HealthScore = {
  total: number;
  category: 'excellent' | 'good' | 'moderate' | 'needs-improvement';
  recommendations: string[];
  bgColor: string;
};

export default function HealthAssessmentPage() {
  const t = useTranslations('healthAssessment');
  const locale = useLocale();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    height: '',
    weight: '',
    activityLevel: '',
    sleepHours: '',
    stressLevel: '',
    smoking: '',
    drinking: '',
    exerciseFrequency: '',
    diet: '',
  });
  const [result, setResult] = useState<HealthScore | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const calculateHealthScore = (): HealthScore => {
    let score = 100;
    const recommendations: string[] = [];

    const age = parseInt(formData.age);
    const height = parseFloat(formData.height) / 100;
    const weight = parseFloat(formData.weight);
    const bmi = weight / (height * height);

    if (bmi < 18.5 || bmi > 25) {
      score -= 15;
      recommendations.push(t('recommendations.bmi'));
    }

    if (formData.activityLevel === 'low') {
      score -= 10;
      recommendations.push(t('recommendations.activityLow'));
    } else if (formData.activityLevel === 'moderate') {
      score -= 5;
    }

    if (parseInt(formData.sleepHours) < 7) {
      score -= 10;
      recommendations.push(t('recommendations.sleep'));
    }

    if (formData.stressLevel === 'high') {
      score -= 15;
      recommendations.push(t('recommendations.stressHigh'));
    } else if (formData.stressLevel === 'moderate') {
      score -= 5;
    }

    if (formData.smoking === 'yes') {
      score -= 20;
      recommendations.push(t('recommendations.smoking'));
    }

    if (formData.drinking === 'frequent') {
      score -= 15;
      recommendations.push(t('recommendations.drinkingFrequent'));
    } else if (formData.drinking === 'moderate') {
      score -= 5;
    }

    if (formData.exerciseFrequency === 'never') {
      score -= 10;
      recommendations.push(t('recommendations.exerciseNever'));
    }

    if (formData.diet === 'poor') {
      score -= 15;
      recommendations.push(t('recommendations.dietPoor'));
    } else if (formData.diet === 'average') {
      score -= 5;
    }

    if (age > 50) {
      score -= 5;
      recommendations.push(t('recommendations.age'));
    }

    let category: HealthScore['category'];
    if (score >= 85) {
      category = 'excellent';
    } else if (score >= 70) {
      category = 'good';
    } else if (score >= 50) {
      category = 'moderate';
    } else {
      category = 'needs-improvement';
    }

    let bgColor: string;
    switch (category) {
      case 'excellent':
        bgColor = 'bg-green-100';
        break;
      case 'good':
        bgColor = 'bg-blue-100';
        break;
      case 'moderate':
        bgColor = 'bg-yellow-100';
        break;
      case 'needs-improvement':
        bgColor = 'bg-red-100';
        break;
      default:
        bgColor = 'bg-gray-100';
    }

    return { 
      total: Math.max(0, score), 
      category, 
      recommendations,
      bgColor
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const healthScore = calculateHealthScore();
    setResult(healthScore);
    setStep(3);
  };

  const getCategoryInfo = (category: HealthScore['category']) => {
    switch (category) {
      case 'excellent':
        return {
          title: t('results.excellent.title'),
          description: t('results.excellent.description'),
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          icon: <CheckCircle className="h-16 w-16 text-green-600" />
        };
      case 'good':
        return {
          title: t('results.good.title'),
          description: t('results.good.description'),
          color: 'text-blue-600',
          bgColor: 'bg-blue-50',
          icon: <Activity className="h-16 w-16 text-blue-600" />
        };
      case 'moderate':
        return {
          title: t('results.moderate.title'),
          description: t('results.moderate.description'),
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          icon: <AlertCircle className="h-16 w-16 text-yellow-600" />
        };
      case 'needs-improvement':
        return {
          title: t('results.needsImprovement.title'),
          description: t('results.needsImprovement.description'),
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          icon: <HeartPulse className="h-16 w-16 text-red-600" />
        };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-8 pt-20">
          <Link 
            href={`/${locale}`} 
            className="inline-flex items-center text-gray-600 hover:text-green-600 transition-colors mb-8"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            <span>{t('backToHome')}</span>
          </Link>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-teal-600 p-8 text-white">
              <div className="flex items-center space-x-4">
                <HeartPulse className="h-12 w-12" />
                <div>
                  <h1 className="text-3xl font-bold">{t('title')}</h1>
                  <p className="text-green-100 mt-2">{t('subtitle')}</p>
                </div>
              </div>
            </div>

            <div className="p-8">
              {step === 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('step1.title')}</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('step1.age')}</label>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder={t('step1.agePlaceholder')}
                        min="1"
                        max="120"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('step1.gender')}</label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      >
                        <option value="">{t('step1.selectGender')}</option>
                        <option value="male">{t('step1.male')}</option>
                        <option value="female">{t('step1.female')}</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('step1.height')} (cm)</label>
                        <input
                          type="number"
                          name="height"
                          value={formData.height}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder={t('step1.heightPlaceholder')}
                          min="50"
                          max="250"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('step1.weight')} (kg)</label>
                        <input
                          type="number"
                          name="weight"
                          value={formData.weight}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder={t('step1.weightPlaceholder')}
                          min="20"
                          max="300"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setStep(2)}
                    className="w-full mt-8 px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                  >
                    {t('nextStep')}
                  </button>
                </div>
              )}

              {step === 2 && (
                <form onSubmit={handleSubmit}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('step2.title')}</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('step2.activityLevel')}</label>
                      <select
                        name="activityLevel"
                        value={formData.activityLevel}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      >
                        <option value="">{t('step2.selectActivityLevel')}</option>
                        <option value="low">{t('step2.activityLow')}</option>
                        <option value="moderate">{t('step2.activityModerate')}</option>
                        <option value="high">{t('step2.activityHigh')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('step2.sleepHours')}</label>
                      <input
                        type="number"
                        name="sleepHours"
                        value={formData.sleepHours}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder={t('step2.sleepPlaceholder')}
                        min="0"
                        max="24"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('step2.stressLevel')}</label>
                      <select
                        name="stressLevel"
                        value={formData.stressLevel}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      >
                        <option value="">{t('step2.selectStressLevel')}</option>
                        <option value="low">{t('step2.stressLow')}</option>
                        <option value="moderate">{t('step2.stressModerate')}</option>
                        <option value="high">{t('step2.stressHigh')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('step2.smoking')}</label>
                      <select
                        name="smoking"
                        value={formData.smoking}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      >
                        <option value="">{t('step2.selectOption')}</option>
                        <option value="no">{t('step2.noSmoking')}</option>
                        <option value="yes">{t('step2.yesSmoking')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('step2.drinking')}</label>
                      <select
                        name="drinking"
                        value={formData.drinking}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      >
                        <option value="">{t('step2.selectDrinking')}</option>
                        <option value="never">{t('step2.drinkingNever')}</option>
                        <option value="moderate">{t('step2.drinkingModerate')}</option>
                        <option value="frequent">{t('step2.drinkingFrequent')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('step2.exerciseFrequency')}</label>
                      <select
                        name="exerciseFrequency"
                        value={formData.exerciseFrequency}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      >
                        <option value="">{t('step2.selectExercise')}</option>
                        <option value="never">{t('step2.exerciseNever')}</option>
                        <option value="1-2">{t('step2.exercise1to2')}</option>
                        <option value="3-4">{t('step2.exercise3to4')}</option>
                        <option value="5+">{t('step2.exercise5plus')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('step2.diet')}</label>
                      <select
                        name="diet"
                        value={formData.diet}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      >
                        <option value="">{t('step2.selectDiet')}</option>
                        <option value="good">{t('step2.dietGood')}</option>
                        <option value="average">{t('step2.dietAverage')}</option>
                        <option value="poor">{t('step2.dietPoor')}</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex space-x-4 mt-8">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      {t('previousStep')}
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                    >
                      {t('submitAssessment')}
                    </button>
                  </div>
                </form>
              )}

              {step === 3 && result && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('results.title')}</h2>
                  <div className={`${getCategoryInfo(result.category).bgColor} rounded-xl p-8 mb-6`}>
                    <div className="flex items-center justify-center mb-4">
                      {getCategoryInfo(result.category).icon}
                    </div>
                    <div className="text-center">
                      <div className={`text-6xl font-bold ${getCategoryInfo(result.category).color} mb-2`}>
                        {result.total}
                      </div>
                      <div className={`text-xl font-semibold ${getCategoryInfo(result.category).color} mb-2`}>
                        {getCategoryInfo(result.category).title}
                      </div>
                      <p className="text-gray-600">
                        {getCategoryInfo(result.category).description}
                      </p>
                    </div>
                  </div>

                  {result.recommendations.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{t('results.recommendations')}</h3>
                      <div className="space-y-3">
                        {result.recommendations.map((recommendation, index) => (
                          <div 
                            key={index}
                            className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg"
                          >
                            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                            <p className="text-gray-700">{recommendation}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-4 mt-8">
                    <button
                      onClick={() => {
                        setStep(1);
                        setResult(null);
                        setFormData({
                          age: '',
                          gender: '',
                          height: '',
                          weight: '',
                          activityLevel: '',
                          sleepHours: '',
                          stressLevel: '',
                          smoking: '',
                          drinking: '',
                          exerciseFrequency: '',
                          diet: '',
                        });
                      }}
                      className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      {t('retakeAssessment')}
                    </button>
                    <Link
                      href={`/${locale}`}
                      className="flex-1 px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors text-center"
                    >
                      {t('backToHome')}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 text-center text-gray-500 text-sm">
            <p>{t('disclaimer')}</p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
