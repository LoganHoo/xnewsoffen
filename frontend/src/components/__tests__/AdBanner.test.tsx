import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import AdBanner from '../AdBanner'

declare global {
  interface Window {
    adsbygoogle: unknown[] & { push: (arg: unknown) => void }
  }
}

describe('AdBanner Component', () => {
  const mockPush = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    // Mock window.adsbygoogle
    Object.defineProperty(window, 'adsbygoogle', {
      value: [],
      writable: true,
      configurable: true
    })
    window.adsbygoogle.push = mockPush
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('renders ad banner with default props', () => {
    render(<AdBanner slot="123456" />)

    const adElement = document.querySelector('ins.adsbygoogle')
    expect(adElement).toBeInTheDocument()
    expect(adElement).toHaveClass('adsbygoogle')
    expect(adElement).toHaveAttribute('data-ad-client', 'ca-pub-6979038780373619')
    expect(adElement).toHaveAttribute('data-ad-slot', '123456')
    expect(adElement).toHaveAttribute('data-ad-format', 'auto')
    expect(adElement).toHaveAttribute('data-full-width-responsive', 'true')
  })

  test('renders ad banner with custom slot', () => {
    render(<AdBanner slot="789012" />)

    const adElement = document.querySelector('ins.adsbygoogle')
    expect(adElement).toHaveAttribute('data-ad-slot', '789012')
  })

  test('applies custom className', () => {
    render(<AdBanner slot="123456" className="custom-class" />)

    const container = document.querySelector('.ad-container')
    expect(container).toHaveClass('custom-class')
  })

  test('renders with rectangle format', () => {
    render(<AdBanner slot="123456" format="rectangle" />)

    const adElement = document.querySelector('ins.adsbygoogle')
    expect(adElement).not.toHaveAttribute('data-ad-format')
    expect(adElement).not.toHaveAttribute('data-full-width-responsive')

    const container = adElement?.parentElement
    expect(container).toHaveClass('w-[300px]')
    expect(container).toHaveClass('h-[250px]')
  })

  test('renders with horizontal format', () => {
    render(<AdBanner slot="123456" format="horizontal" />)

    const adElement = document.querySelector('ins.adsbygoogle')
    expect(adElement).not.toHaveAttribute('data-ad-format')

    const container = adElement?.parentElement
    expect(container).toHaveClass('w-[728px]')
    expect(container).toHaveClass('h-[90px]')
  })

  test('renders with vertical format', () => {
    render(<AdBanner slot="123456" format="vertical" />)

    const adElement = document.querySelector('ins.adsbygoogle')
    expect(adElement).not.toHaveAttribute('data-ad-format')

    const container = adElement?.parentElement
    expect(container).toHaveClass('w-[160px]')
    expect(container).toHaveClass('h-[600px]')
  })

  test('pushes ad to adsbygoogle array on mount', () => {
    render(<AdBanner slot="123456" />)

    expect(mockPush).toHaveBeenCalledWith({})
  })

  test('only pushes ad once even on re-renders', () => {
    const { rerender } = render(<AdBanner slot="123456" />)

    expect(mockPush).toHaveBeenCalledTimes(1)

    rerender(<AdBanner slot="123456" />)

    expect(mockPush).toHaveBeenCalledTimes(1)
  })

  test('handles adsbygoogle push error gracefully', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
    mockPush.mockImplementation(() => {
      throw new Error('AdSense error')
    })

    render(<AdBanner slot="123456" />)

    expect(consoleSpy).toHaveBeenCalledWith('AdSense error:', expect.any(Error))
    consoleSpy.mockRestore()
  })

  test('initializes adsbygoogle array if not exists', () => {
    // @ts-expect-error - Testing window property deletion
    delete window.adsbygoogle

    render(<AdBanner slot="123456" />)

    expect(window.adsbygoogle).toBeDefined()
    expect(Array.isArray(window.adsbygoogle)).toBe(true)
  })
})
