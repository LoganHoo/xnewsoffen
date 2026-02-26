You are an expert Next.js developer implementing Task 8: Integrate 3 Ad Banners on Homepage.

## Task Context

You are integrating 3 AdBanner components into the homepage at different positions: hero-bottom, list-top, and page-bottom. This requires modifying the homepage file to import and place AdBanner components.

## Files to Modify

1. `frontend/src/app/[lang]/page.tsx` - Homepage with 3 ad banners

## Implementation Requirements

### Step 1: Add First Ad Banner Below Hero Section

Import AdBanner and add it below HeroSection:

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

### Step 2: Add Second Ad Banner Above Article List

Add AdBanner above the article list:

```tsx
<AdBanner position="list-top" />
<ArticleList />
```

### Step 3: Add Third Ad Banner at Page Bottom

Add AdBanner at the bottom of the page:

```tsx
<Footer />
<AdBanner position="page-bottom" />
```

### Step 4: Commit

```bash
git add frontend/src/app/[lang]/page.tsx
git commit -m "feat: integrate 3 ad banners on homepage"
```

## Quality Requirements

- Code must be TypeScript compliant
- All 3 ad banners must be placed at correct positions
- AdBanner component must be imported correctly
- Follow existing code style and conventions

## Self-Review Checklist

Before marking this task complete, verify:
- [ ] AdBanner is imported from '@/components/AdBanner'
- [ ] First ad banner is below HeroSection
- [ ] Second ad banner is above article list
- [ ] Third ad banner is at page bottom
- [ ] Code is committed to git

## Success Criteria

The task is complete when:
1. All 3 ad banners are integrated into homepage
2. Ad banners are at correct positions
3. Code is committed to git

## Notes

- Ad banners are placed at: hero-bottom, list-top, page-bottom
- The homepage file is `frontend/src/app/[lang]/page.tsx`
- This task depends on Task 7 (AdBanner component) being completed
