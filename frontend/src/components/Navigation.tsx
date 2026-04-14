'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { ChevronRight, Search, Bell, User, Menu, X, LogOut, Settings, Globe } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslations, useLocale } from 'next-intl';
import ThemeToggle from './ThemeToggle';

const Navigation: React.FC = () => {
  const { user, isAuthenticated, logout, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations('navigation');
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contentDropdownOpen, setContentDropdownOpen] = useState(false);
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const DropdownMenu = React.memo(({ children, isOpen }: { children: React.ReactNode; isOpen: boolean }) => (
    <div className={`absolute left-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-md shadow-lg border border-gray-200 dark:border-slate-700 transition-all duration-300 transform origin-top-left ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
      <div className="py-1">
        {children}
      </div>
    </div>
  ));

  DropdownMenu.displayName = 'DropdownMenu';

  useEffect(() => {
    setMounted(true);
  }, []);

  // 键盘导航支持
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setContentDropdownOpen(false);
        setToolsDropdownOpen(false);
        setUserDropdownOpen(false);
        setLangDropdownOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleUserClick = () => {
    if (isAuthenticated) {
      setUserDropdownOpen(!userDropdownOpen);
    } else {
      router.push(`/${locale}/login`);
    }
  };

  const handleLanguageChange = (newLocale: string) => {
    const currentPath = pathname.replace(`/${locale}`, '');
    router.push(`/${newLocale}${currentPath}`);
    setLangDropdownOpen(false);
  };

  if (!mounted) {
    return null;
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md z-50 shadow-sm border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href={`/${locale}`} className="flex items-center space-x-2">
              <img 
                src="/logo.png" 
                alt={t('siteName')} 
                className="h-10 w-10 object-contain"
              />
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-500">
                {t('siteName')}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href={`/${locale}`} className="text-primary-600 dark:text-primary-400 font-medium hover:text-primary-500 transition-colors">
                {t('home')}
              </Link>
              <div className="relative group">
                <button 
                  onClick={() => setContentDropdownOpen(!contentDropdownOpen)}
                  className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 font-medium hover:text-primary-500 transition-colors"
                >
                  <span>{t('contentCenter')}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                  <DropdownMenu isOpen={contentDropdownOpen}>
                    <Link href={`/${locale}/categories`} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-700 hover:text-primary-700">
                      {t('categories')}
                    </Link>
                    <Link href={`/${locale}/search`} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-700 hover:text-primary-700">
                      {t('search')}
                    </Link>
                    <Link href={`/${locale}/rumor-debunking`} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-700 hover:text-primary-700">
                      {t('rumorDebunking')}
                    </Link>
                  </DropdownMenu>
              </div>
              <div className="relative group">
                <button 
                  onClick={() => setToolsDropdownOpen(!toolsDropdownOpen)}
                  className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 font-medium hover:text-primary-500 transition-colors"
                >
                  <span>{t('healthTools')}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                  <DropdownMenu isOpen={toolsDropdownOpen}>
                    <Link href={`/${locale}/tools/health-assessment`} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-700 hover:text-primary-700">
                      {t('healthAssessment')}
                    </Link>
                    <Link href={`/${locale}/tools/diet-plan`} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-700 hover:text-primary-700">
                      {t('dietPlan')}
                    </Link>
                    <Link href={`/${locale}/tools/exercise-tracking`} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-700 hover:text-primary-700">
                      {t('exerciseTracking')}
                    </Link>
                  </DropdownMenu>
              </div>
              <Link href={`/${locale}/categories`} className="text-gray-700 dark:text-gray-300 font-medium hover:text-primary-500 transition-colors">
                {t('categories')}
              </Link>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              
              <Link href={`/${locale}/search`} className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors">
                <Search className="h-5 w-5" />
              </Link>
              <button className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors">
                <Bell className="h-5 w-5" />
              </button>
              
              {/* Language Switcher */}
              <div className="relative">
                <button 
                  onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                  className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors"
                >
                  <Globe className="h-5 w-5" />
                </button>
                {langDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-slate-800 rounded-md shadow-lg border border-gray-200 dark:border-slate-700">
                    <div className="py-1">
                      <button
                        onClick={() => handleLanguageChange('zh')}
                        className={`w-full text-left px-4 py-2 text-sm ${locale === 'zh' ? 'text-primary-700 dark:text-primary-400 bg-primary-50 dark:bg-slate-700' : 'text-gray-700 dark:text-gray-300'} hover:bg-primary-50 dark:hover:bg-slate-700 hover:text-primary-700`}
                      >
                        中文
                      </button>
                      <button
                        onClick={() => handleLanguageChange('en')}
                        className={`w-full text-left px-4 py-2 text-sm ${locale === 'en' ? 'text-primary-700 dark:text-primary-400 bg-primary-50 dark:bg-slate-700' : 'text-gray-700 dark:text-gray-300'} hover:bg-primary-50 dark:hover:bg-slate-700 hover:text-primary-700`}
                      >
                        English
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="relative">
                <button 
                  onClick={handleUserClick}
                  className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors"
                >
                  <User className="h-5 w-5" />
                </button>
                
                {!authLoading && isAuthenticated && userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-md shadow-lg border border-gray-200 dark:border-slate-700">
                    <div className="px-4 py-3 border-b border-gray-200 dark:border-slate-700">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {user?.firstName} {user?.lastName}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{user?.email}</p>
                    </div>
                    <div className="py-1">
                      <Link 
                        href={`/${locale}/profile`} 
                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-700 hover:text-primary-700"
                      >
                        <Settings className="h-4 w-4 mr-2" />
                        {t('settings')}
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        {t('logout')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
          <div className="fixed inset-y-0 right-0 max-w-xs w-full overflow-y-auto bg-white dark:bg-slate-900 shadow-xl">
            <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-slate-700">
              <span className="text-lg font-semibold text-gray-900 dark:text-white">{t('menu')}</span>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-4 space-y-2">
              <Link 
                href={`/${locale}`} 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-700 rounded-lg"
              >
                {t('home')}
              </Link>
              <Link 
                href={`/${locale}/categories`} 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-700 rounded-lg"
              >
                {t('categories')}
              </Link>
              <Link 
                href={`/${locale}/search`} 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-700 rounded-lg"
              >
                {t('search')}
              </Link>
              <Link 
                href={`/${locale}/rumor-debunking`} 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-700 rounded-lg"
              >
                {t('rumorDebunking')}
              </Link>
              <Link 
                href={`/${locale}/tools/health-assessment`} 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-700 rounded-lg"
              >
                {t('healthAssessment')}
              </Link>
              <Link 
                href={`/${locale}/tools/diet-plan`} 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-700 rounded-lg"
              >
                {t('dietPlan')}
              </Link>
              <Link 
                href={`/${locale}/tools/exercise-tracking`} 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-700 rounded-lg"
              >
                {t('exerciseTracking')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;