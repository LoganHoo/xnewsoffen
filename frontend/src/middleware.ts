import createMiddleware from 'next-intl/middleware';
import type { NextRequest, NextResponse } from 'next/server';
import { locales, defaultLocale } from './i18n/index';
import { NextResponse as NR } from 'next/server';

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always'
});

function detectLocale(request: NextRequest): string {
  const savedLocale = request.cookies.get('NEXT_LOCALE')?.value;
  if (savedLocale && (savedLocale === 'zh' || savedLocale === 'en')) {
    return savedLocale;
  }

  const cfCountry = request.headers.get('cf-ipcountry');
  if (cfCountry === 'CN') {
    return 'zh';
  }

  const acceptLanguage = request.headers.get('accept-language');
  if (acceptLanguage) {
    const languages = acceptLanguage.split(',').map(lang => lang.split(';')[0].trim().substring(0, 2).toLowerCase());
    if (languages.includes('zh')) {
      return 'zh';
    }
    if (languages.includes('en')) {
      return 'en';
    }
  }

  const xForwardedFor = request.headers.get('x-forwarded-for');
  if (xForwardedFor) {
    const ip = xForwardedFor.split(',')[0].trim();
    const chinaIPPatterns = [
      /^1\./, /^14\./, /^27\./, /^42\./, /^49\./, /^58\./, /^59\./,
      /^60\./, /^61\./, /^106\./, /^110\./, /^111\./, /^112\./,
      /^113\./, /^114\./, /^115\./, /^116\./, /^117\./, /^118\./,
      /^119\./, /^120\./, /^121\./, /^122\./, /^123\./, /^124\./,
      /^125\./, /^180\./, /^182\./, /^183\./, /^202\./, /^210\./,
      /^211\./, /^218\./, /^219\./, /^220\./, /^221\./, /^222\./, /^223\./,
    ];
    
    if (chinaIPPatterns.some(pattern => pattern.test(ip))) {
      return 'zh';
    }
  }

  return 'en';
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  if (pathname === '/') {
    const locale = detectLocale(request);
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;
    const response = NR.redirect(url, 307);
    response.cookies.set('NEXT_LOCALE', locale, {
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
      sameSite: 'lax'
    });
    return response;
  }
  
  const staticFilePatterns = [
    '/_next/',
    '/api/',
    '/favicon.ico',
    '/manifest.json',
    '/sw.js',
    '/icons/',
    '/images/',
    '/logo.png'
  ];
  
  for (const pattern of staticFilePatterns) {
    if (pathname.includes(pattern)) {
      return;
    }
  }
  
  return intlMiddleware(request);
}

export const config = {
  matcher: '/((?!_next/static|_next/image|api|favicon.ico|manifest.json|sw.js|icons/|images/|logo\\.png).*)',
};
