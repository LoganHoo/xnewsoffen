import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';

const Footer: React.FC = () => {
  const locale = useLocale();
  const t = useTranslations('footer');
  const tNav = useTranslations('navigation');

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <img 
                src="/logo.png" 
                alt={tNav('siteName')} 
                className="h-8 w-8 object-contain"
              />
              <span className="text-xl font-bold text-white">
                {tNav('siteName')}
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {t('siteDescription')}
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-400">
                <Mail className="h-4 w-4" />
                <span className="text-sm">{t('email')}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Phone className="h-4 w-4" />
                <span className="text-sm">{t('phone')}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{t('address')}</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">{t('quickLinks')}</h3>
            <ul className="space-y-3">
              <li><Link href={`/${locale}`} className="text-gray-400 hover:text-primary-400 transition-colors">{tNav('home')}</Link></li>
              <li><Link href={`/${locale}/categories`} className="text-gray-400 hover:text-primary-400 transition-colors">{tNav('categories')}</Link></li>
              <li><Link href={`/${locale}/search`} className="text-gray-400 hover:text-primary-400 transition-colors">{tNav('search')}</Link></li>
              <li><Link href={`/${locale}/rumor-debunking`} className="text-gray-400 hover:text-primary-400 transition-colors">{tNav('rumorDebunking')}</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">{t('healthCategories')}</h3>
            <ul className="space-y-3">
              <li><Link href={`/${locale}/categories/1`} className="text-gray-400 hover:text-primary-400 transition-colors">{t('nutrition')}</Link></li>
              <li><Link href={`/${locale}/categories/2`} className="text-gray-400 hover:text-primary-400 transition-colors">{t('fitness')}</Link></li>
              <li><Link href={`/${locale}/categories/3`} className="text-gray-400 hover:text-primary-400 transition-colors">{t('mentalHealth')}</Link></li>
              <li><Link href={`/${locale}/categories/4`} className="text-gray-400 hover:text-primary-400 transition-colors">{t('diseasePrevention')}</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">{t('legal')}</h3>
            <ul className="space-y-3">
              <li><Link href={`/${locale}/privacy`} className="text-gray-400 hover:text-primary-400 transition-colors">{t('privacyPolicy')}</Link></li>
              <li><Link href={`/${locale}/terms`} className="text-gray-400 hover:text-primary-400 transition-colors">{t('termsOfService')}</Link></li>
              <li><Link href={`/${locale}/cookies`} className="text-gray-400 hover:text-primary-400 transition-colors">{t('cookiePolicy')}</Link></li>
              <li><Link href={`/${locale}/contact`} className="text-gray-400 hover:text-primary-400 transition-colors">{t('contact')}</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8">
          <div className="text-center text-gray-400 text-sm">
            <p>{t('footerCopyright')}</p>
            <p className="mt-2">奥芬医健宝健康科技（北京）有限公司</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;