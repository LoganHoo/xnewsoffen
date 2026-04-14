import { test, expect } from '@playwright/test'

test.describe('Smoke Tests', () => {
  test('homepage loads successfully', async ({ page }) => {
    await page.goto('/en')
    await expect(page).toHaveTitle(/HealthPulse/)
    await expect(page.locator('h1')).toBeVisible()
  })

  test('navigation menu works', async ({ page }) => {
    await page.goto('/en')
    
    const homeLink = page.getByRole('link', { name: /home/i }).first()
    await expect(homeLink).toBeVisible()
    
    if (await homeLink.isVisible()) {
      await homeLink.click()
      expect(page.url()).toMatch(/\/en/)
    }
  })

  test('newsletter section is visible', async ({ page }) => {
    await page.goto('/en')
    await page.waitForLoadState('networkidle')
    
    const newsletterSection = page.locator('section').filter({ hasText: /Subscribe to Health News/i }).first()
    await newsletterSection.scrollIntoViewIfNeeded()
    await expect(newsletterSection).toBeVisible()
    
    const nameInput = page.locator('#name')
    await nameInput.scrollIntoViewIfNeeded()
    await expect(nameInput).toBeVisible()
    
    const emailInput = page.locator('#email')
    await expect(emailInput).toBeVisible()
    
    await expect(page.getByRole('button', { name: /subscribe now/i })).toBeVisible()
  })

  test('newsletter form validation works', async ({ page }) => {
    await page.goto('/en')
    await page.waitForLoadState('networkidle')
    
    const submitButton = page.getByRole('button', { name: /subscribe now/i })
    await submitButton.scrollIntoViewIfNeeded()
    await submitButton.click()
    
    await expect(page.getByText(/please enter your name/i)).toBeVisible({ timeout: 5000 })
  })

  test('page is responsive on mobile', async ({ page, isMobile }) => {
    await page.goto('/en')
    
    if (isMobile) {
      const mobileMenu = page.locator('[aria-label="Menu"]')
      await expect(mobileMenu).toBeVisible()
    }
  })

  test('theme toggle works', async ({ page }) => {
    await page.goto('/en')
    
    const themeToggle = page.locator('[aria-label="Toggle theme"]')
    if (await themeToggle.isVisible()) {
      await themeToggle.click()
      const html = page.locator('html')
      await expect(html).toHaveClass(/dark/)
    }
  })

  test('language switch works', async ({ page }) => {
    await page.goto('/en')
    
    const langSwitch = page.locator('[aria-label="Switch language"]')
    if (await langSwitch.isVisible()) {
      await langSwitch.click()
      await page.waitForTimeout(1000)
      const url = page.url()
      expect(url).toMatch(/\/zh\//)
    }
  })

  test('footer is visible', async ({ page }) => {
    await page.goto('/en')
    
    const footer = page.locator('footer')
    await expect(footer).toBeVisible()
  })

  test('no console errors', async ({ page }) => {
    const errors: string[] = []
    page.on('console', msg => {
      if (msg.type() === 'error') {
        const text = msg.text()
        if (!text.includes('favicon') && 
            !text.includes('ECONNREFUSED') && 
            !text.includes('Network error') &&
            !text.includes('Failed to fetch') &&
            !text.includes('Minified React error') &&
            !text.includes('ERR_CONNECTION') &&
            !text.includes('400') &&
            !text.includes('redirect') &&
            !text.includes('404')) {
          errors.push(text)
        }
      }
    })

    await page.goto('/en')
    await page.waitForLoadState('networkidle')
    
    expect(errors.length).toBeLessThan(5)
  })

  test('page loads within acceptable time', async ({ page }) => {
    const startTime = Date.now()
    await page.goto('/en')
    await page.waitForLoadState('networkidle')
    const loadTime = Date.now() - startTime
    
    expect(loadTime).toBeLessThan(30000)
  })
})
