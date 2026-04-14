import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import SearchClient from './SearchClient';

export default async function SearchPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  unstable_setRequestLocale(lang);
  
  const t = await getTranslations({ locale: lang, namespace: 'search' });
  
  const translations = {
    title: t('title'),
    placeholder: t('placeholder'),
    button: t('button'),
    results: t('results'),
    noResults: t('noResults'),
    tryAgain: t('tryAgain'),
    loading: t('loading'),
    error: t('error'),
  };

  return <SearchClient translations={translations} />;
}
