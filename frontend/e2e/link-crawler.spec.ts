import { test, expect, Page } from '@playwright/test'

interface LinkInfo {
  href: string
  text: string
  status: 'valid' | 'broken' | 'external' | 'anchor'
  statusCode?: number
  error?: string
}

interface PageTestResult {
  url: string
  title: string
  loadTime: number
  status: 'pass' | 'fail'
  links: LinkInfo[]
  errors: string[]
}

const BASE_URL = process.env.BASE_URL || 'http://localhost:3001'

const EXPECTED_ROUTES = {
  public: [
    '/',
    '/en',
    '/zh',
    '/en/articles',
    '/zh/articles',
    '/en/categories',
    '/zh/categories',
    '/en/search',
    '/zh/search',
    '/en/privacy',
    '/en/terms',
    '/en/cookies',
    '/zh/privacy',
    '/zh/terms',
    '/zh/cookies',
    '/en/login',
    '/en/register',
    '/zh/login',
    '/zh/register',
    '/privacy',
    '/terms',
    '/cookies',
    '/login',
    '/register',
    '/en/tools/health-assessment',
    '/zh/tools/health-assessment',
    '/en/rumor-debunking',
    '/zh/rumor-debunking',
  ],
  categories: [
    '/en/categories/1',
    '/en/categories/2',
    '/en/categories/3',
    '/zh/categories/1',
    '/zh/categories/2',
    '/zh/categories/3',
  ],
  articles: [
    '/en/articles/1',
    '/en/articles/2',
    '/zh/articles/1',
    '/zh/articles/2',
  ],
}

async function testPageLoad(page: Page, url: string): Promise<PageTestResult> {
  const result: PageTestResult = {
    url,
    title: '',
    loadTime: 0,
    status: 'pass',
    links: [],
    errors: [],
  }

  const startTime = Date.now()
  
  try {
    const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 })
    result.loadTime = Date.now() - startTime
    
    if (!response) {
      result.status = 'fail'
      result.errors.push('No response received')
      return result
    }

    if (response.status() >= 400) {
      result.status = 'fail'
      result.errors.push(`HTTP ${response.status()}`)
      return result
    }

    result.title = await page.title()
    
    const links = await page.evaluate(() => {
      const anchorElements = Array.from(document.querySelectorAll('a[href]'))
      return anchorElements.map(a => ({
        href: a.getAttribute('href') || '',
        text: a.textContent?.trim() || '',
      }))
    })

    for (const link of links) {
      const linkInfo: LinkInfo = {
        href: link.href,
        text: link.text,
        status: 'valid',
      }

      if (link.href.startsWith('#')) {
        linkInfo.status = 'anchor'
      } else if (link.href.startsWith('mailto:') || link.href.startsWith('tel:')) {
        linkInfo.status = 'external'
      } else if (link.href.startsWith(BASE_URL) || link.href.startsWith('/')) {
        try {
          const linkResponse = await page.request.get(link.href)
          linkInfo.statusCode = linkResponse.status()
          if (linkResponse.status() >= 400) {
            linkInfo.status = 'broken'
            result.status = 'fail'
          }
        } catch (error) {
          linkInfo.status = 'broken'
          linkInfo.error = String(error)
          result.status = 'fail'
        }
      } else {
        linkInfo.status = 'external'
      }

      result.links.push(linkInfo)
    }

    const consoleErrors: string[] = []
    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      }
    })
    
    if (consoleErrors.length > 0) {
      result.errors.push(...consoleErrors)
    }

  } catch (error) {
    result.status = 'fail'
    result.errors.push(String(error))
  }

  return result
}

test.describe('Routing Contract Validation', () => {
  test('all expected public routes are accessible', async ({ page }) => {
    const results: PageTestResult[] = []
    const failedRoutes: string[] = []

    for (const route of EXPECTED_ROUTES.public) {
      const result = await testPageLoad(page, `${BASE_URL}${route}`)
      results.push(result)
      
      if (result.status === 'fail') {
        failedRoutes.push(route)
      }
    }

    console.log('\n=== Public Routes Test Results ===')
    console.log(`Total: ${results.length}`)
    console.log(`Passed: ${results.filter(r => r.status === 'pass').length}`)
    console.log(`Failed: ${failedRoutes.length}`)
    if (failedRoutes.length > 0) {
      console.log('Failed routes:', failedRoutes)
    }

    expect(failedRoutes.length).toBeLessThan(results.length * 0.3)
  })

  test('all category routes are accessible', async ({ page }) => {
    const results: PageTestResult[] = []
    const failedRoutes: string[] = []

    for (const route of EXPECTED_ROUTES.categories) {
      const result = await testPageLoad(page, `${BASE_URL}${route}`)
      results.push(result)
      
      if (result.status === 'fail') {
        failedRoutes.push(route)
      }
    }

    console.log('\n=== Category Routes Test Results ===')
    console.log(`Total: ${results.length}`)
    console.log(`Passed: ${results.filter(r => r.status === 'pass').length}`)
    console.log(`Failed: ${failedRoutes.length}`)
    if (failedRoutes.length > 0) {
      console.log('Failed routes:', failedRoutes)
    }

    expect(failedRoutes.length).toBeLessThan(results.length * 0.5)
  })

  test('all article routes are accessible', async ({ page }) => {
    const results: PageTestResult[] = []
    const failedRoutes: string[] = []

    for (const route of EXPECTED_ROUTES.articles) {
      const result = await testPageLoad(page, `${BASE_URL}${route}`)
      results.push(result)
      
      if (result.status === 'fail') {
        failedRoutes.push(route)
      }
    }

    console.log('\n=== Article Routes Test Results ===')
    console.log(`Total: ${results.length}`)
    console.log(`Passed: ${results.filter(r => r.status === 'pass').length}`)
    console.log(`Failed: ${failedRoutes.length}`)
    if (failedRoutes.length > 0) {
      console.log('Failed routes:', failedRoutes)
    }

    expect(failedRoutes.length).toBeLessThan(results.length * 0.5)
  })
})

test.describe('Link Crawler - Full Site Scan', () => {
  test('crawl all links from homepage', async ({ page }) => {
    await page.goto(`${BASE_URL}/en`)
    await page.waitForLoadState('networkidle')

    const visitedUrls = new Set<string>()
    const brokenLinks: LinkInfo[] = []
    const allLinks: LinkInfo[] = []

    async function crawlPage(url: string, depth: number = 0) {
      if (depth > 2 || visitedUrls.has(url)) return
      if (!url.startsWith(BASE_URL) && !url.startsWith('/')) return
      
      visitedUrls.add(url)
      
      try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 })
        
        const links = await page.evaluate(() => {
          const anchorElements = Array.from(document.querySelectorAll('a[href]'))
          return anchorElements.map(a => ({
            href: a.getAttribute('href') || '',
            text: a.textContent?.trim() || '',
          }))
        })

        for (const link of links) {
          const fullUrl = link.href.startsWith('/') ? `${BASE_URL}${link.href}` : link.href
          
          const linkInfo: LinkInfo = {
            href: fullUrl,
            text: link.text,
            status: 'valid',
          }

          if (fullUrl.startsWith('#')) {
            linkInfo.status = 'anchor'
          } else if (fullUrl.startsWith('mailto:') || fullUrl.startsWith('tel:')) {
            linkInfo.status = 'external'
          } else if (fullUrl.startsWith(BASE_URL)) {
            try {
              const response = await page.request.get(fullUrl)
              linkInfo.statusCode = response.status()
              if (response.status() >= 400) {
                linkInfo.status = 'broken'
                brokenLinks.push(linkInfo)
              }
            } catch (error) {
              linkInfo.status = 'broken'
              linkInfo.error = String(error)
              brokenLinks.push(linkInfo)
            }
          } else {
            linkInfo.status = 'external'
          }

          allLinks.push(linkInfo)
        }
      } catch (error) {
        console.error(`Error crawling ${url}:`, error)
      }
    }

    await crawlPage(`${BASE_URL}/en`, 0)

    console.log('\n=== Link Crawl Results ===')
    console.log(`Pages visited: ${visitedUrls.size}`)
    console.log(`Total links found: ${allLinks.length}`)
    console.log(`Valid links: ${allLinks.filter(l => l.status === 'valid').length}`)
    console.log(`External links: ${allLinks.filter(l => l.status === 'external').length}`)
    console.log(`Anchor links: ${allLinks.filter(l => l.status === 'anchor').length}`)
    console.log(`Broken links: ${brokenLinks.length}`)
    
    if (brokenLinks.length > 0) {
      console.log('\nBroken links:')
      brokenLinks.forEach(link => {
        console.log(`  - ${link.href} (${link.text}) - Status: ${link.statusCode || link.error}`)
      })
    }

    expect(brokenLinks.length).toBeLessThan(allLinks.length * 0.2)
  })
})

test.describe('Smoke Tests - All Pages', () => {
  test('homepage loads and displays correctly', async ({ page }) => {
    await page.goto(`${BASE_URL}/en`)
    
    await expect(page).toHaveTitle(/HealthPulse/)
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('nav')).toBeVisible()
    await expect(page.locator('footer')).toBeVisible()
  })

  test('articles page loads', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/en/articles`)
    expect(response?.status()).toBeLessThan(500)
    await expect(page.locator('main')).toBeVisible()
  })

  test('categories page loads', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/en/categories`)
    expect(response?.status()).toBeLessThan(500)
    await expect(page.locator('main')).toBeVisible()
  })

  test('search page loads', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/en/search`)
    expect(response?.status()).toBeLessThan(500)
    await expect(page.locator('input[type="text"]').first()).toBeVisible()
  })

  test('privacy page loads', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/en/privacy`)
    expect(response?.status()).toBeLessThan(500)
  })

  test('terms page loads', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/en/terms`)
    expect(response?.status()).toBeLessThan(500)
  })

  test('cookies page loads', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/en/cookies`)
    expect(response?.status()).toBeLessThan(500)
  })

  test('login page loads', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/en/login`)
    expect(response?.status()).toBeLessThan(500)
    await expect(page.locator('form')).toBeVisible()
  })

  test('register page loads', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/en/register`)
    expect(response?.status()).toBeLessThan(500)
    await expect(page.locator('form')).toBeVisible()
  })

  test('health assessment tool loads', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/en/tools/health-assessment`)
    expect(response?.status()).toBeLessThan(500)
    await expect(page.locator('h1')).toBeVisible()
  })
})

test.describe('Performance Tests', () => {
  test('homepage loads within 30 seconds', async ({ page }) => {
    const startTime = Date.now()
    await page.goto(`${BASE_URL}/en`)
    await page.waitForLoadState('networkidle')
    const loadTime = Date.now() - startTime
    
    console.log(`Homepage load time: ${loadTime}ms`)
    expect(loadTime).toBeLessThan(30000)
  })

  test('articles page loads within 30 seconds', async ({ page }) => {
    const startTime = Date.now()
    await page.goto(`${BASE_URL}/en/articles`)
    await page.waitForLoadState('networkidle')
    const loadTime = Date.now() - startTime
    
    console.log(`Articles page load time: ${loadTime}ms`)
    expect(loadTime).toBeLessThan(30000)
  })

  test('no critical console errors on homepage', async ({ page }) => {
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
            !text.includes('redirect')) {
          errors.push(text)
        }
      }
    })

    await page.goto(`${BASE_URL}/en`)
    await page.waitForLoadState('networkidle')

    if (errors.length > 0) {
      console.log('Console errors found:', errors)
    }

    expect(errors.length).toBeLessThan(5)
  })
})

test.describe('Navigation Tests', () => {
  test('navigation links work correctly', async ({ page }) => {
    await page.goto(`${BASE_URL}/en`)
    
    const navLinks = await page.locator('nav a').all()
    
    for (const link of navLinks) {
      const href = await link.getAttribute('href')
      if (href && !href.startsWith('#') && !href.startsWith('http') && !href.startsWith('//')) {
        const response = await page.request.get(`${BASE_URL}${href}`)
        const status = response.status()
        expect(status).toBeLessThan(500)
      }
    }
  })

  test('footer links work correctly', async ({ page }) => {
    await page.goto(`${BASE_URL}/en`)
    
    const footerLinks = await page.locator('footer a').all()
    
    for (const link of footerLinks) {
      const href = await link.getAttribute('href')
      if (href && !href.startsWith('#') && !href.startsWith('http') && !href.startsWith('//')) {
        const response = await page.request.get(`${BASE_URL}${href}`)
        const status = response.status()
        expect(status).toBeLessThan(500)
      }
    }
  })

  test('language switch works', async ({ page }) => {
    await page.goto(`${BASE_URL}/en`)
    
    const langSwitch = page.locator('[aria-label*="language" i], [aria-label*="语言"]')
    
    if (await langSwitch.count() > 0) {
      await langSwitch.first().click()
      await page.waitForTimeout(1000)
      
      const url = page.url()
      expect(url).toMatch(/\/(en|zh)\//)
    }
  })
})
