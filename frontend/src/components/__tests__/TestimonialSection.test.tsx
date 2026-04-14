import React from 'react'
import { render, screen } from '@testing-library/react'
import TestimonialSection from '../TestimonialSection'

// Mock next-intl
jest.mock('next-intl', () => ({
  useTranslations: jest.fn()
}))

import { useTranslations } from 'next-intl'

describe('TestimonialSection Component', () => {
  const mockUseTranslations = useTranslations as jest.Mock

  beforeEach(() => {
    jest.clearAllMocks()
    mockUseTranslations.mockImplementation(() => (key: string) => {
      const translations: Record<string, string> = {
        'title': '用户心声',
        'description': '听听我们的用户怎么说',
        'fitnessInstructor': '健身教练',
        'fitnessInstructorQuote': '这个平台改变了我的生活方式',
        'nutritionist': '营养师',
        'nutritionistQuote': '专业的内容让我受益匪浅',
        'softwareEngineer': '软件工程师',
        'softwareEngineerQuote': '非常实用的健康工具'
      }
      return translations[key] || key
    })
  })

  test('renders section title and description', () => {
    render(<TestimonialSection />)

    expect(screen.getByText('用户心声')).toBeInTheDocument()
    expect(screen.getByText('听听我们的用户怎么说')).toBeInTheDocument()
  })

  test('renders all 3 testimonial cards', () => {
    render(<TestimonialSection />)

    expect(screen.getByText('Zhang Ming')).toBeInTheDocument()
    expect(screen.getByText('Li Na')).toBeInTheDocument()
    expect(screen.getByText('Wang Qiang')).toBeInTheDocument()
  })

  test('renders user roles', () => {
    render(<TestimonialSection />)

    expect(screen.getByText('健身教练')).toBeInTheDocument()
    expect(screen.getByText('营养师')).toBeInTheDocument()
    expect(screen.getByText('软件工程师')).toBeInTheDocument()
  })

  test('renders user quotes', () => {
    render(<TestimonialSection />)

    expect(screen.getByText('这个平台改变了我的生活方式')).toBeInTheDocument()
    expect(screen.getByText('专业的内容让我受益匪浅')).toBeInTheDocument()
    expect(screen.getByText('非常实用的健康工具')).toBeInTheDocument()
  })

  test('renders star ratings', () => {
    const { container } = render(<TestimonialSection />)

    // Check for star icons
    const stars = container.querySelectorAll('svg')
    expect(stars.length).toBeGreaterThanOrEqual(15) // 3 cards x 5 stars each
  })

  test('renders user avatars', () => {
    const { container } = render(<TestimonialSection />)

    const avatars = container.querySelectorAll('img[alt]')
    expect(avatars.length).toBe(3)

    // Check avatar sources
    expect(avatars[0]).toHaveAttribute('src', expect.stringContaining('fitness%20instructor'))
    expect(avatars[1]).toHaveAttribute('src', expect.stringContaining('nutritionist'))
    expect(avatars[2]).toHaveAttribute('src', expect.stringContaining('software%20engineer'))
  })

  test('renders quote icons', () => {
    const { container } = render(<TestimonialSection />)

    const quoteIcons = container.querySelectorAll('svg')
    expect(quoteIcons.length).toBeGreaterThanOrEqual(3)
  })

  test('renders cards in grid layout', () => {
    const { container } = render(<TestimonialSection />)

    const grid = container.querySelector('.grid')
    expect(grid).toHaveClass('grid-cols-1')
    expect(grid).toHaveClass('md:grid-cols-3')
  })

  test('cards have hover effects', () => {
    const { container } = render(<TestimonialSection />)

    const cards = container.querySelectorAll('[class*="hover:shadow-xl"]')
    expect(cards.length).toBeGreaterThanOrEqual(3)
  })

  test('section has gradient background', () => {
    const { container } = render(<TestimonialSection />)

    const section = container.querySelector('section')
    expect(section).toHaveClass('bg-gradient-to-b')
    expect(section).toHaveClass('from-white')
    expect(section).toHaveClass('to-green-50')
  })

  test('handles missing translation keys gracefully', () => {
    mockUseTranslations.mockImplementation(() => (key: string) => key)

    render(<TestimonialSection />)

    expect(screen.getByText('title')).toBeInTheDocument()
    expect(screen.getByText('description')).toBeInTheDocument()
  })

  test('renders filled stars for ratings', () => {
    const { container } = render(<TestimonialSection />)

    // Check for filled star classes
    const filledStars = container.querySelectorAll('.fill-yellow-400')
    expect(filledStars.length).toBeGreaterThanOrEqual(14) // 5 + 5 + 4 stars
  })
})
