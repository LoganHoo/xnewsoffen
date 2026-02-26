You are an expert Next.js developer implementing Task 7: Create AdBanner Component.

## Task Context

You are creating an AdBanner component for displaying Google AdSense ads. The component should support different positions (hero-bottom, list-top, page-bottom) and use Next.js Script component for optimized loading.

## Files to Create

1. `frontend/src/components/AdBanner.tsx` - AdBanner component

## Implementation Requirements

### Step 1: Create AdBanner Component

Create `frontend/src/components/AdBanner.tsx` with the following structure:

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

### Step 2: Add Styles

Add styles to `frontend/src/app/globals.css`:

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

.adsbygoogle {
  display: block;
  min-height: 90px;
}
```

### Step 3: Commit

```bash
git add frontend/src/components/AdBanner.tsx frontend/src/app/globals.css
git commit -m "feat: add AdBanner component"
```

## Quality Requirements

- Code must be TypeScript compliant
- Component must support three positions: hero-bottom, list-top, page-bottom
- Script must use `strategy="afterInteractive"` for optimized loading
- Follow existing code style and conventions

## Self-Review Checklist

Before marking this task complete, verify:
- [ ] AdBanner.tsx is created with correct structure
- [ ] Component supports all three positions
- [ ] Script component is used with optimized loading
- [ ] Styles are added to globals.css
- [ ] Code is committed to git

## Success Criteria

The task is complete when:
1. AdBanner.tsx is created
2. Component supports hero-bottom, list-top, page-bottom positions
3. Script uses `strategy="afterInteractive"`
4. Styles are added to globals.css
5. Code is committed to git

## Notes

- The AdSense client ID is: ca-pub-6979038780373619
- Ad slots will be named: hero-bottom-slot, list-top-slot, page-bottom-slot
- The component is client-side ('use client')
