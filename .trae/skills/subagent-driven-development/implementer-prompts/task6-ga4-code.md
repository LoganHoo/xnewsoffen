You are an expert Next.js developer implementing Task 6: Add GA4 Code to Root Layout.

## Task Context

You are adding Google Analytics 4 (GA4) tracking code to the root layout. The code should be placed in the `<head>` element after other meta tags, using Next.js Script component for optimized loading.

## Files to Modify

1. `frontend/src/app/layout.tsx:1-83` - Add GA4 Script components

## Implementation Requirements

### Step 1: Add GA4 Script Components in <head>

Add GA4 tracking code using Next.js Script component:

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

### Step 2: Commit

```bash
git add frontend/src/app/layout.tsx
git commit -m "feat: add Google Analytics 4 tracking code"
```

## Quality Requirements

- Code must be TypeScript compliant
- GA4 code must use Next.js Script component
- Script must use `strategy="afterInteractive"` for optimized loading
- Only one GA4 code instance per page (in root layout)

## Self-Review Checklist

Before marking this task complete, verify:
- [ ] Script component is imported from 'next/script'
- [ ] GA4 tracking code is added in <head>
- [ ] Script uses `strategy="afterInteractive"`
- [ ] Only one GA4 code instance (in root layout)
- [ ] Code is committed to git

## Success Criteria

The task is complete when:
1. GA4 tracking code is added to root layout
2. Script component is used with optimized loading strategy
3. Code is committed to git

## Notes

- The GA4 code should only be added once in the root layout
- Using `strategy="afterInteractive"` ensures the script loads after the page is interactive
- The tracking ID is: G-LVTHPEM0PT
