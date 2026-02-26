You are an expert Next.js developer implementing Task 5: Update providers.tsx to Support i18n.

## Task Context

You are updating the providers.tsx file to support internationalization by removing hardcoded locale and allowing the locale to come from URL parameters.

## Files to Modify

1. `frontend/src/app/providers.tsx:1-30` - Remove hardcoded locale

## Implementation Requirements

### Step 1: Remove Hardcoded Locale

Remove the hardcoded locale state and let the locale come from URL parameters:

```tsx
// Remove:
const [locale] = useState('zh');

// The locale will now come from the URL via [lang] parameter
```

### Step 2: Commit

```bash
git add frontend/src/app/providers.tsx
git commit -m "refactor: remove hardcoded locale from providers"
```

## Quality Requirements

- Code must be TypeScript compliant
- No hardcoded locale should remain
- Locale should come from URL parameters
- Follow existing code style and conventions

## Self-Review Checklist

Before marking this task complete, verify:
- [ ] Hardcoded locale state is removed
- [ ] No manual locale switching logic remains
- [ ] Code is clean and follows project conventions
- [ ] Changes are committed to git

## Success Criteria

The task is complete when:
1. Hardcoded locale is removed from providers.tsx
2. Code is committed to git
3. Locale will come from URL parameters

## Notes

- The locale will be managed by the [lang] parameter in the URL
- This is a simple refactoring task
- The NextIntlClientProvider in app/[lang]/layout.tsx will handle the locale
