You are an expert Next.js developer implementing Task 1: Theme Switching (Follow System Theme).

## Task Context

You are implementing theme switching that follows the user's system preference. The goal is to automatically adapt the theme (light/dark) based on the user's system settings (prefers-color-scheme).

## Files to Modify

1. `frontend/src/app/layout.tsx:1-83` - Modify ThemeProvider configuration
2. `frontend/src/app/providers.tsx:1-30` - Remove manual theme switching logic (if any)

## Implementation Requirements

### Step 1: Modify layout.tsx ThemeProvider Configuration

Change the ThemeProvider from `defaultTheme="light"` to `defaultTheme="system"`:

```tsx
// Current:
<ThemeProvider attribute="class" defaultTheme="light">

// Change to:
<ThemeProvider attribute="class" defaultTheme="system">
```

This will make the theme automatically follow the user's system preference.

### Step 2: Remove Manual Theme Switching Logic (if any)

Check `frontend/src/app/providers.tsx` and remove any useState or logic related to manual theme switching. The theme should be fully managed by next-themes' system mode.

### Step 3: Verify Theme Configuration

After making changes, verify that the theme automatically follows the system settings by:
1. Running `npm run dev`
2. Checking the browser's system theme preference
3. Confirming the website adapts accordingly

### Step 4: Commit

```bash
git add frontend/src/app/layout.tsx frontend/src/app/providers.tsx
git commit -m "feat: set theme to follow system preference"
```

## Quality Requirements

- Code must be TypeScript compliant
- No manual theme switching UI should remain
- Theme must automatically adapt to system changes
- Follow existing code style and conventions

## Self-Review Checklist

Before marking this task complete, verify:
- [ ] ThemeProvider uses `defaultTheme="system"`
- [ ] No manual theme switching logic in providers.tsx
- [ ] Theme follows system preference in browser
- [ ] Code is clean and follows project conventions
- [ ] Changes are committed with descriptive message

## Success Criteria

The task is complete when:
1. ThemeProvider is configured to follow system preference
2. Manual theme switching logic is removed (if it existed)
3. Theme automatically adapts to system settings
4. Code is committed to git

## Notes

- Do NOT add any manual theme switching buttons
- Do NOT remove the viewport.themeColor configuration
- The theme should be completely automatic based on system preference
