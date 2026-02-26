You are an expert Next.js developer implementing Task 3: Create Language Routing Middleware.

## Task Context

You are implementing middleware for i18n routing that handles `/zh/` and `/en/` URL prefixes. The middleware should redirect root path to default locale and ensure all routes have language prefix.

## Files to Create

1. `frontend/src/middleware.ts` - Middleware for locale routing

## Implementation Requirements

### Step 1: Create Middleware File

Create `frontend/src/middleware.ts` with the following structure:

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

### Step 2: Commit

```bash
git add frontend/src/middleware.ts
git commit -m "feat: add i18n middleware for locale routing"
```

## Quality Requirements

- Code must be TypeScript compliant
- Middleware must handle all routes correctly
- Root path must redirect to default locale
- API and static routes must be excluded

## Self-Review Checklist

Before marking this task complete, verify:
- [ ] middleware.ts is created with correct structure
- [ ] Root path redirects to default locale (/zh/)
- [ ] API and static routes are excluded
- [ ] Code is committed to git

## Success Criteria

The task is complete when:
1. middleware.ts is created
2. Root path redirects to /zh/
3. API and static routes are excluded
4. Code is committed to git

## Notes

- The middleware uses the i18n.ts configuration from Task 2
- Default locale is Chinese ('zh')
- All routes except API and static files will have language prefix
