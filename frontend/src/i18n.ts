export const locales = ['zh', 'en'] as const;
export const defaultLocale = 'zh' as const;
export type Locale = (typeof locales)[number];

export const getLocaleFromPathname = (pathname: string): Locale => {
  const segments = pathname.split('/');
  const locale = segments[1];
  if (locale && locales.includes(locale as Locale)) {
    return locale as Locale;
  }
  return defaultLocale;
};
