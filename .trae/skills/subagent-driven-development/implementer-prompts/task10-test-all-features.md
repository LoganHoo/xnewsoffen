You are an expert Next.js developer implementing Task 10: Test All Features.

## Task Context

You are testing all implemented features to ensure they work correctly. This includes theme switching, internationalization, GA4 tracking, and ad banners.

## Files to Test

- All pages and components created in previous tasks

## Implementation Requirements

### Step 1: Test Theme Switching

Verify that theme follows system preference:
1. Set system theme to light mode
2. Visit the website and verify it's in light mode
3. Set system theme to dark mode
4. Visit the website and verify it's in dark mode
5. Confirm theme automatically adapts to system changes

### Step 2: Test Internationalization

Verify i18n routing and translations:
1. Visit `/` and verify it redirects to `/zh/`
2. Visit `/zh/` and verify Chinese content is displayed
3. Visit `/en/` and verify English content is displayed
4. Verify all navigation links work with language prefixes
5. Test all routes: /, /articles, /categories, /search

### Step 3: Test GA4 Tracking

Verify GA4 tracking code is working:
1. Open browser developer tools
2. Check Network tab for GA4 script loading
3. Verify gtag.js is loaded from Google
4. Check Console for any GA4 errors
5. (Optional) Use Google Analytics real-time report to verify data

### Step 4: Test Ad Banners

Verify ad banners are displayed correctly:
1. Check that all 3 ad banners are displayed on homepage
2. Verify ad banners are at correct positions (hero-bottom, list-top, page-bottom)
3. Check browser console for ad loading errors
4. Verify ad code loads asynchronously
5. Test responsive layout on different screen sizes

### Step 5: Commit

```bash
git add .
git commit -m "test: verify all features working correctly"
```

## Quality Requirements

- All features must work as expected
- No console errors or warnings
- Responsive layout must work correctly
- All translations must be accurate

## Self-Review Checklist

Before marking this task complete, verify:
- [ ] Theme follows system preference
- [ ] i18n routing works correctly
- [ ] GA4 tracking code is loaded
- [ ] All 3 ad banners are displayed
- [ ] No console errors
- [ ] Responsive layout works
- [ ] Code is committed to git

## Success Criteria

The task is complete when:
1. Theme switching works correctly
2. Internationalization routing works correctly
3. GA4 tracking code is loaded
4. All ad banners are displayed correctly
5. No console errors
6. Code is committed to git

## Notes

- This is the final task in the implementation plan
- All previous tasks must be completed before this task
- Document any issues found during testing
- This task marks the completion of all features
