import { test, expect } from '@playwright/test'

test.describe('Newsletter Subscription E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/en', { timeout: 60000 })
  })

  test('newsletter form elements are visible', async ({ page }) => {
    const nameInput = page.locator('#name')
    await nameInput.scrollIntoViewIfNeeded()
    await expect(nameInput).toBeVisible()
    
    const emailInput = page.locator('#email')
    await expect(emailInput).toBeVisible()
    
    await expect(page.getByRole('button', { name: /subscribe now/i })).toBeVisible()
  })

  test('shows error for missing name', async ({ page }) => {
    const emailInput = page.locator('#email')
    
    await emailInput.scrollIntoViewIfNeeded()
    await emailInput.fill('john@example.com')
    
    await page.getByRole('button', { name: /subscribe now/i }).click()
    
    await expect(page.getByText(/please enter your name/i)).toBeVisible({ timeout: 5000 })
  })

  test('shows error for missing email', async ({ page }) => {
    const nameInput = page.locator('#name')
    
    await nameInput.scrollIntoViewIfNeeded()
    await nameInput.fill('John Doe')
    
    await page.getByRole('button', { name: /subscribe now/i }).click()
    
    await expect(page.getByText(/please enter your email/i)).toBeVisible({ timeout: 5000 })
  })

  test('privacy note is displayed', async ({ page }) => {
    const privacyNote = page.getByText(/we respect your privacy/i)
    await privacyNote.scrollIntoViewIfNeeded()
    await expect(privacyNote).toBeVisible()
  })

  test('all topic options are displayed', async ({ page }) => {
    const topicsSection = page.getByText('Health areas you are interested in')
    await topicsSection.scrollIntoViewIfNeeded()
    
    await expect(page.getByText('Nutrition Health').first()).toBeVisible()
    await expect(page.getByText('Fitness').first()).toBeVisible()
    await expect(page.getByText('Mental Health').first()).toBeVisible()
    await expect(page.getByText('Chronic Disease Management').first()).toBeVisible()
    await expect(page.getByText('Lifestyle').first()).toBeVisible()
    await expect(page.getByText('Health Science Popularization').first()).toBeVisible()
  })

  test('form inputs accept text', async ({ page }) => {
    const nameInput = page.locator('#name')
    const emailInput = page.locator('#email')
    
    await nameInput.scrollIntoViewIfNeeded()
    await nameInput.fill('Test User')
    await emailInput.fill('test@example.com')
    
    await expect(nameInput).toHaveValue('Test User')
    await expect(emailInput).toHaveValue('test@example.com')
  })
})
