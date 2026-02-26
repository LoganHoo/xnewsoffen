You are an expert Next.js developer implementing Task 9: Update Navigation Component for i18n.

## Task Context

You are updating the Navigation component to support internationalization by adding language switching links and using useTranslations hook for all navigation items.

## Files to Modify

1. `frontend/src/components/Navigation.tsx` - Navigation component

## Implementation Requirements

### Step 1: Add Language Switching Links

Update Navigation component to use useTranslations and useLocale hooks:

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

### Step 2: Commit

```bash
git add frontend/src/components/Navigation.tsx
git commit -m "feat: add i18n support to Navigation component"
```

## Quality Requirements

- Code must be TypeScript compliant
- All navigation items must use useTranslations hook
- All links must include locale parameter
- Follow existing code style and conventions

## Self-Review Checklist

Before marking this task complete, verify:
- [ ] useTranslations hook is imported and used
- [ ] useLocale hook is imported and used
- [ ] All navigation links include locale parameter
- [ ] Translation keys match those in messages files
- [ ] Code is committed to git

## Success Criteria

The task is complete when:
1. Navigation component uses useTranslations hook
2. Navigation component uses useLocale hook
3. All links include locale parameter
4. Code is committed to git

## Notes

- Translation keys should match those in messages/zh.json and messages/en.json
- The locale parameter comes from URL, not from state
- This task depends on Task 2 (i18n config) being completed
