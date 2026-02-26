You are an expert Next.js developer implementing Task 2: Create i18n Configuration and Translation Files.

## Task Context

You are implementing internationalization (i18n) with URL-based routing using `/zh/` and `/en/` prefixes. The goal is to support Chinese and English languages with SEO-friendly URLs.

## Files to Create

1. `frontend/src/i18n.ts` - i18n configuration file
2. `frontend/src/messages/zh.json` - Chinese translation file
3. `frontend/src/messages/en.json` - English translation file

## Implementation Requirements

### Step 1: Create i18n Configuration File

Create `frontend/src/i18n.ts` with the following structure:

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

### Step 2: Create Chinese Translation File

Create `frontend/src/messages/zh.json` with Chinese translations:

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

### Step 3: Create English Translation File

Create `frontend/src/messages/en.json` with English translations:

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

### Step 4: Commit

```bash
git add frontend/src/i18n.ts frontend/src/messages/
git commit -m "feat: add i18n config and translation files"
```

## Quality Requirements

- Code must be TypeScript compliant
- Translation files must be valid JSON
- All translation keys must have both zh and en versions
- Follow existing code style and conventions

## Self-Review Checklist

Before marking this task complete, verify:
- [ ] i18n.ts is created with correct structure
- [ ] messages/zh.json is created with Chinese translations
- [ ] messages/en.json is created with English translations
- [ ] All translation keys match between zh and en
- [ ] Code is committed to git

## Success Criteria

The task is complete when:
1. i18n.ts configuration file is created
2. messages/zh.json is created with Chinese translations
3. messages/en.json is created with English translations
4. All files are committed to git

## Notes

- Translation keys should follow a hierarchical structure (e.g., nav.home, hero.title)
- Default locale is Chinese ('zh')
- Translation files will be expanded in later tasks as we migrate pages
