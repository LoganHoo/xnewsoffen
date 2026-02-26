You are an expert Next.js developer implementing Task 4: Restructure Directory Structure for i18n Routing.

## Task Context

You are restructuring the app directory to support language-based routing with `/zh/` and `/en/` prefixes. This involves moving existing pages to `app/[lang]/` directory and updating imports.

## Files to Create/Move

1. Create: `frontend/src/app/[lang]/layout.tsx` - Language-specific layout
2. Create: `frontend/src/app/[lang]/page.tsx` - Language-specific homepage
3. Move: `frontend/src/app/page.tsx` → `frontend/src/app/[lang]/page.tsx`
4. Move: `frontend/src/app/articles/page.tsx` → `frontend/src/app/[lang]/articles/page.tsx`
5. Move: `frontend/src/app/articles/[id]/page.tsx` → `frontend/src/app/[lang]/articles/[id]/page.tsx`
6. Move: `frontend/src/app/categories/page.tsx` → `frontend/src/app/[lang]/categories/page.tsx`
7. Move: `frontend/src/app/categories/[id]/page.tsx` → `frontend/src/app/[lang]/categories/[id]/page.tsx`
8. Move: `frontend/src/app/search/page.tsx` → `frontend/src/app/[lang]/search/page.tsx`
9. Delete: `frontend/src/app/page.tsx` - Old homepage
10. Delete: `frontend/src/app/articles/page.tsx` - Old articles list
11. Delete: `frontend/src/app/articles/[id]/page.tsx` - Old article detail
12. Delete: `frontend/src/app/categories/page.tsx` - Old categories list
13. Delete: `frontend/src/app/categories/[id]/page.tsx` - Old category detail
14. Delete: `frontend/src/app/search/page.tsx` - Old search page

## Implementation Requirements

### Step 1: Create Language Layout File

Create `frontend/src/app/[lang]/layout.tsx` with NextIntlClientProvider:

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

### Step 2: Migrate Homepage to [lang]/page.tsx

Move content from `frontend/src/app/page.tsx` to `frontend/src/app/[lang]/page.tsx` and update to use translations:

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

### Step 3: Migrate Other Pages to [lang]/ Directory

Move all existing pages to `app/[lang]/` directory and update them to:
1. Accept `lang` parameter from props
2. Use `useTranslations` hook for translations
3. Update all imports to use new paths
4. Preserve all existing functionality

### Step 4: Delete Old Page Files

After migration, delete the old page files:
```bash
rm frontend/src/app/page.tsx
rm frontend/src/app/articles/page.tsx
rm frontend/src/app/articles/[id]/page.tsx
rm frontend/src/app/categories/page.tsx
rm frontend/src/app/categories/[id]/page.tsx
rm frontend/src/app/search/page.tsx
```

### Step 5: Commit

```bash
git add frontend/src/app/
git commit -m "refactor: restructure app directory for i18n routing"
```

## Quality Requirements

- Code must be TypeScript compliant
- All pages must use `useTranslations` hook
- All pages must accept `lang` parameter
- Old files must be deleted after migration
- Follow existing code style and conventions

## Self-Review Checklist

Before marking this task complete, verify:
- [ ] app/[lang]/layout.tsx is created
- [ ] app/[lang]/page.tsx is created with translations
- [ ] All pages are moved to app/[lang]/ directory
- [ ] All pages use useTranslations hook
- [ ] Old page files are deleted
- [ ] Code is committed to git

## Success Criteria

The task is complete when:
1. Language layout is created
2. Homepage is migrated to app/[lang]/page.tsx
3. All pages are moved to app/[lang]/ directory
4. Old page files are deleted
5. Code is committed to git

## Notes

- This is a major refactoring that affects all pages
- Ensure all component imports are updated to new paths
- Test all routes after migration
- Translation keys will be expanded in later tasks
