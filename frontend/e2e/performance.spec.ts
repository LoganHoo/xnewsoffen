import { test, expect } from '@playwright/test'

// Type definitions for Performance API
interface LayoutShift extends PerformanceEntry {
  hadRecentInput: boolean;
  value: number;
}

interface PerformanceEventTiming extends PerformanceEntry {
  processingStart: number;
  startTime: number;
}

test.describe('Performance Tests', () => {
  test('page loads within 3 seconds', async ({ page }) => {
    const startTime = Date.now()
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    const loadTime = Date.now() - startTime
    
    expect(loadTime).toBeLessThan(3000)
  })

  test('first contentful paint is fast', async ({ page }) => {
    const metrics = await page.evaluate(() => {
      return new Promise((resolve) => {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries()
          const fcp = entries.find(entry => entry.name === 'first-contentful-paint')
          if (fcp) {
            resolve(fcp.startTime)
          }
        })
        observer.observe({ entryTypes: ['paint'] })
      })
    })
    
    expect(metrics).toBeLessThan(2000)
  })

  test('largest contentful paint is reasonable', async ({ page }) => {
    const lcp = await page.evaluate(() => {
      return new Promise((resolve) => {
        new PerformanceObserver((list) => {
          const entries = list.getEntries()
          const lcpEntry = entries[entries.length - 1]
          resolve(lcpEntry.startTime)
        }).observe({ entryTypes: ['largest-contentful-paint'] })
      })
    })
    
    expect(lcp).toBeLessThan(2500)
  })

  test('cumulative layout shift is low', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    const cls = await page.evaluate(() => {
      return new Promise((resolve) => {
        let clsValue = 0
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            const layoutShift = entry as LayoutShift;
            if (!layoutShift.hadRecentInput) {
              clsValue += layoutShift.value
            }
          }
          resolve(clsValue)
        }).observe({ entryTypes: ['layout-shift'] })
      })
    })
    
    expect(cls).toBeLessThan(0.1)
  })

  test('first input delay is acceptable', async ({ page }) => {
    await page.goto('/')

    const fid = await page.evaluate(() => {
      return new Promise((resolve) => {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            const firstInput = entry as PerformanceEventTiming;
            resolve(firstInput.processingStart - firstInput.startTime)
          }
        }).observe({ entryTypes: ['first-input'] })
      })
    })

    expect(fid).toBeLessThan(100)
  })

  test('time to interactive is reasonable', async ({ page }) => {
    await page.goto('/')
    
    const tti = await page.evaluate(() => {
      return new Promise((resolve) => {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries()
          const longTasks = entries.filter(entry => entry.duration > 50)
          if (longTasks.length === 0) {
            resolve(performance.now())
          }
        })
        observer.observe({ entryTypes: ['longtask'] })
      })
    })
    
    expect(tti).toBeLessThan(3500)
  })

  test('bundle size is optimized', async ({ page, request }) => {
    const jsSizes: number[] = []
    
    page.on('response', async (response) => {
      const url = response.url()
      if (url.endsWith('.js')) {
        const size = (await response.body()).length
        jsSizes.push(size)
      }
    })
    
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    const totalJsSize = jsSizes.reduce((sum, size) => sum + size, 0)
    const totalJsSizeKB = totalJsSize / 1024
    
    expect(totalJsSizeKB).toBeLessThan(500)
  })

  test('number of HTTP requests is reasonable', async ({ page }) => {
    let requestCount = 0
    
    page.on('request', () => {
      requestCount++
    })
    
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    expect(requestCount).toBeLessThan(50)
  })

  test('images are optimized', async ({ page, request }) => {
    const imageSizes: number[] = []
    
    page.on('response', async (response) => {
      const url = response.url()
      if (url.match(/\.(jpg|jpeg|png|webp|gif)$/i)) {
        const size = (await response.body()).length
        imageSizes.push(size)
      }
    })
    
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    imageSizes.forEach(size => {
      const sizeKB = size / 1024
      expect(sizeKB).toBeLessThan(200)
    })
  })

  test('no memory leaks during navigation', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    const initialMemory = await page.evaluate(() => {
      return (performance as any).memory?.usedJSHeapSize || 0
    })
    
    for (let i = 0; i < 10; i++) {
      await page.reload()
      await page.waitForLoadState('networkidle')
    }
    
    const finalMemory = await page.evaluate(() => {
      return (performance as any).memory?.usedJSHeapSize || 0
    })
    
    const memoryIncrease = finalMemory - initialMemory
    const memoryIncreaseMB = memoryIncrease / (1024 * 1024)
    
    expect(memoryIncreaseMB).toBeLessThan(10)
  })
})
