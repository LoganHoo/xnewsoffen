import { getMessages, unstable_setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import { locales } from '@/i18n';
import Providers from '@/app/providers';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';
import { getAdSenseScriptUrl, isAdSenseEnabled } from '@/config/ads.config';

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  
  if (!locales.includes(lang as 'zh' | 'en')) {
    notFound();
  }

  unstable_setRequestLocale(lang);
  const messages = await getMessages({ locale: lang });

  return (
    <>
      {isAdSenseEnabled() && (
        <Script
          async
          src={getAdSenseScriptUrl()}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      )}
      <Providers locale={lang} messages={messages}>
        <Navigation />
        <main className="min-h-screen pt-16">
          {children}
        </main>
        <Footer />
        <ServiceWorkerRegister />
      </Providers>
    </>
  );
}
