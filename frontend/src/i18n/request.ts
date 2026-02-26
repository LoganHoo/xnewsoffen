import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';
import { locales } from './index';

export default getRequestConfig(async ({ locale }) => {
  if (!locale || !locales.includes(locale as 'zh' | 'en')) notFound();

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});