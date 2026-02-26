# 主题、国际化、GA4 和广告功能实施计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**目标**: 实现主题自动切换、国际化路由、GA4 统计和首页广告位功能

**架构**: 使用 next-themes 实现系统主题跟随，使用 next-intl 实现国际化路由，使用 Next.js Script 组件优化 GA4 和广告代码加载

**技术栈**: Next.js 16+, next-themes, next-intl, TypeScript

---

## Task 1: 主题切换（跟随系统主题）

**Files:**
- Modify: `frontend/src/app/layout.tsx:1-83`
- Modify: `frontend/src/app/providers.tsx:1-30`

**Step 1: 修改 layout.tsx 的 ThemeProvider 配置**

```tsx
// 将 defaultTheme="light" 改为 defaultTheme="system"
<ThemeProvider attribute="class" defaultTheme="system">
```

**Step 2: 移除 providers.tsx 中的手动主题切换逻辑（如果有）**

```tsx
// 移除任何与主题切换相关的 useState 和逻辑
```

**Step 3: 验证主题配置**

Run: `npm run dev`
Expected: 主题自动跟随系统设置

**Step 4: 提交**

```bash
git add frontend/src/app/layout.tsx frontend/src/app/providers.tsx
git commit -m "feat: set theme to follow system preference"
```

---

## Task 2: 创建国际化配置和翻译文件

**Files:**
- Create: `frontend/src/i18n.ts`
- Create: `frontend/src/messages/zh.json`
- Create: `frontend/src/messages/en.json`

**Step 1: 创建 i18n 配置文件**

```typescript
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
```

**Step 2: 创建中文翻译文件**

```json
{
  "nav": {
    "home": "首页",
    "articles": "文章",
    "categories": "分类",
    "search": "搜索"
  },
  "hero": {
    "title": "健康脉搏",
    "subtitle": "你的个人健康旅程伙伴"
  }
}
```

**Step 3: 创建英文翻译文件**

```json
{
  "nav": {
    "home": "Home",
    "articles": "Articles",
    "categories": "Categories",
    "search": "Search"
  },
  "hero": {
    "title": "HealthPulse",
    "subtitle": "Your Personal Health Journey Partner"
  }
}
```

**Step 4: 提交**

```bash
git add frontend/src/i18n.ts frontend/src/messages/
git commit -m "feat: add i18n config and translation files"
```

---

## Task 3: 创建语言路由中间件

**Files:**
- Create: `frontend/src/middleware.ts`

**Step 1: 创建中间件文件**

```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { locales, defaultLocale, getLocaleFromPathname } from './i18n';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // 检查路径是否已包含语言前缀
  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );

  // 如果路径缺少语言前缀，重定向到默认语言
  if (pathnameIsMissingLocale) {
    const locale = getLocaleFromPathname(pathname);
    return NextResponse.redirect(
      new URL(`/${locale}${pathname}`, request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
```

**Step 2: 提交**

```bash
git add frontend/src/middleware.ts
git commit -m "feat: add i18n middleware for locale routing"
```

---

## Task 4: 重构目录结构支持语言路由

**Files:**
- Create: `frontend/src/app/[lang]/layout.tsx`
- Create: `frontend/src/app/[lang]/page.tsx`
- Move: `frontend/src/app/page.tsx` → `frontend/src/app/[lang]/page.tsx`
- Move: `frontend/src/app/articles/page.tsx` → `frontend/src/app/[lang]/articles/page.tsx`
- Move: `frontend/src/app/articles/[id]/page.tsx` → `frontend/src/app/[lang]/articles/[id]/page.tsx`
- Move: `frontend/src/app/categories/page.tsx` → `frontend/src/app/[lang]/categories/page.tsx`
- Move: `frontend/src/app/categories/[id]/page.tsx` → `frontend/src/app/[lang]/categories/[id]/page.tsx`
- Move: `frontend/src/app/search/page.tsx` → `frontend/src/app/[lang]/search/page.tsx`

**Step 1: 创建语言布局文件**

```tsx
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n';

export default function LocaleLayout({
  children,
  params: { lang },
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!locales.includes(lang as any)) {
    notFound();
  }

  const messages = getMessages();

  return (
    <NextIntlClientProvider locale={lang} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
```

**Step 2: 迁移首页到 [lang]/page.tsx**

```tsx
import { useTranslations } from 'next-intl';

export default function HomePage({ params: { lang } }: { params: { lang: string } }) {
  const t = useTranslations('hero');

  return (
    <div>
      <h1>{t('title')}</h1>
      <p>{t('subtitle')}</p>
    </div>
  );
}
```

**Step 3: 迁移其他页面到 [lang]/ 目录**

将所有现有页面移动到 `app/[lang]/` 目录，并更新导入路径和翻译调用。

**Step 4: 删除旧的页面文件**

```bash
rm frontend/src/app/page.tsx
rm frontend/src/app/articles/page.tsx
rm frontend/src/app/articles/[id]/page.tsx
rm frontend/src/app/categories/page.tsx
rm frontend/src/app/categories/[id]/page.tsx
rm frontend/src/app/search/page.tsx
```

**Step 5: 提交**

```bash
git add frontend/src/app/
git commit -m "refactor: restructure app directory for i18n routing"
```

---

## Task 5: 更新 providers.tsx 支持国际化

**Files:**
- Modify: `frontend/src/app/providers.tsx:1-30`

**Step 1: 移除硬编码的 locale**

```tsx
// 移除: const [locale] = useState('zh');
// 使用 URL 参数中的 lang
```

**Step 2: 提交**

```bash
git add frontend/src/app/providers.tsx
git commit -m "refactor: remove hardcoded locale from providers"
```

---

## Task 6: 添加 GA4 代码到根布局

**Files:**
- Modify: `frontend/src/app/layout.tsx:1-83`

**Step 1: 在 <head> 后添加 GA4 Script 组件**

```tsx
import Script from 'next/script';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icons/icon-192x192.png" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <meta name="theme-color" content="#16a34a" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="HealthPulse" />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-LVTHPEM0PT"
          strategy="afterInteractive"
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-LVTHPEM0PT');
          `}
        </Script>
      </head>
      <body>
        <Providers>
          {children}
          <ServiceWorkerRegister />
        </Providers>
      </body>
    </html>
  );
}
```

**Step 2: 提交**

```bash
git add frontend/src/app/layout.tsx
git commit -m "feat: add Google Analytics 4 tracking code"
```

---

## Task 7: 创建 AdBanner 组件

**Files:**
- Create: `frontend/src/components/AdBanner.tsx`

**Step 1: 创建广告横幅组件**

```tsx
'use client';

import Script from 'next/script';

interface AdBannerProps {
  position: 'hero-bottom' | 'list-top' | 'page-bottom';
  className?: string;
}

export default function AdBanner({ position, className = '' }: AdBannerProps) {
  return (
    <div className={`ad-banner ad-banner-${position} ${className}`}>
      <Script
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6979038780373619"
        crossorigin="anonymous"
        strategy="afterInteractive"
      />
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-6979038780373619"
        data-ad-slot={`${position}-slot`}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
```

**Step 2: 添加样式**

```css
.ad-banner {
  width: 100%;
  margin: 2rem 0;
  text-align: center;
}

.ad-banner-hero-bottom {
  margin-top: 1rem;
}

.ad-banner-list-top {
  margin-bottom: 1rem;
}

.ad-banner-page-bottom {
  margin-top: 2rem;
}
```

**Step 3: 提交**

```bash
git add frontend/src/components/AdBanner.tsx
git commit -m "feat: add AdBanner component"
```

---

## Task 8: 在首页集成 3 个广告位

**Files:**
- Modify: `frontend/src/app/[lang]/page.tsx`

**Step 1: 在 Hero 下方添加第一个广告位**

```tsx
import AdBanner from '@/components/AdBanner';

export default function HomePage({ params: { lang } }: { params: { lang: string } }) {
  return (
    <div>
      <HeroSection />
      <AdBanner position="hero-bottom" />
      {/* 其他内容 */}
    </div>
  );
}
```

**Step 2: 在文章列表上方添加第二个广告位**

```tsx
<AdBanner position="list-top" />
<ArticleList />
```

**Step 3: 在页面底部添加第三个广告位**

```tsx
<Footer />
<AdBanner position="page-bottom" />
```

**Step 4: 提交**

```bash
git add frontend/src/app/[lang]/page.tsx
git commit -m "feat: integrate 3 ad banners on homepage"
```

---

## Task 9: 更新 Navigation 组件支持国际化

**Files:**
- Modify: `frontend/src/components/Navigation.tsx`

**Step 1: 添加语言切换链接**

```tsx
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

export default function Navigation() {
  const t = useTranslations('nav');
  const locale = useLocale();

  return (
    <nav>
      <Link href={`/${locale}`}>{t('home')}</Link>
      <Link href={`/${locale}/articles`}>{t('articles')}</Link>
      <Link href={`/${locale}/categories`}>{t('categories')}</Link>
      <Link href={`/${locale}/search`}>{t('search')}</Link>
    </nav>
  );
}
```

**Step 2: 提交**

```bash
git add frontend/src/components/Navigation.tsx
git commit -m "feat: add i18n support to Navigation component"
```

---

## Task 10: 测试所有功能

**Files:**
- Test: 所有页面和组件

**Step 1: 测试主题切换**

- 在亮色系统环境下访问网站
- 在暗色系统环境下访问网站
- 验证主题自动跟随系统设置

**Step 2: 测试国际化**

- 访问 `/` 验证重定向到 `/zh/`
- 访问 `/zh/` 验证中文内容
- 访问 `/en/` 验证英文内容
- 验证所有页面路由正常

**Step 3: 测试 GA4**

- 使用浏览器开发者工具验证 GA4 脚本加载
- 使用 Google Analytics 实时报告验证数据上报

**Step 4: 测试广告**

- 验证 3 个广告位正确显示
- 验证广告代码异步加载
- 验证响应式布局

**Step 5: 提交**

```bash
git add .
git commit -m "test: verify all features working correctly"
```

---

## 实施顺序

1. Task 1: 主题切换
2. Task 2: 创建国际化配置和翻译文件
3. Task 3: 创建语言路由中间件
4. Task 4: 重构目录结构支持语言路由
5. Task 5: 更新 providers.tsx
6. Task 6: 添加 GA4 代码
7. Task 7: 创建 AdBanner 组件
8. Task 8: 集成广告位
9. Task 9: 更新 Navigation 组件
10. Task 10: 测试所有功能

---

## 注意事项

- 国际化重构需要迁移所有现有页面到 `app/[lang]/` 目录
- 翻译文件需要覆盖所有文本内容
- 广告代码需要符合 Google AdSense 政策
- GA4 代码需要确保在生产环境正确配置
- 每个任务完成后立即提交，保持提交历史清晰
