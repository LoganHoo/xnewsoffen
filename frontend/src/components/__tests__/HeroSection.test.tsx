import React from 'react'
import { render, screen } from '@testing-library/react'
import HeroSection from '../HeroSection'

// Mock next-intl
jest.mock('next-intl', () => ({
  useTranslations: jest.fn()
}))

import { useTranslations } from 'next-intl'

describe('HeroSection Component', () => {
  const mockUseTranslations = useTranslations as jest.Mock

  beforeEach(() => {
    jest.clearAllMocks()
    mockUseTranslations.mockImplementation(() => (key: string) => {
      const translations: Record<string, string> = {
        'tagline': '您的健康伙伴',
        'mainTitle': '健康生活\n从今天开始',
        'description': '专业的健康资讯，科学的养生指导，让健康触手可及',
        'startAssessment': '开始健康评估',
        'browseArticles': '浏览文章',
        'fitness': '健身运动',
        'nutrition': '营养饮食',
        'mentalHealth': '心理健康',
        'joinCommunity': '加入健康社区',
        'communityTagline': '与百万用户一起追求健康生活',
        'scrollDown': '向下滚动'
      }
      return translations[key] || key
    })
  })

  test('renders hero section with all elements', () => {
    render(<HeroSection />)

    // Check tagline
    expect(screen.getByText('您的健康伙伴')).toBeInTheDocument()

    // Check main title
    expect(screen.getByText('健康生活')).toBeInTheDocument()
    expect(screen.getByText('从今天开始')).toBeInTheDocument()

    // Check description
    expect(screen.getByText('专业的健康资讯，科学的养生指导，让健康触手可及')).toBeInTheDocument()

    // Check CTA buttons
    expect(screen.getByText('开始健康评估')).toBeInTheDocument()
    expect(screen.getByText('浏览文章')).toBeInTheDocument()

    // Check feature icons
    expect(screen.getByText('健身运动')).toBeInTheDocument()
    expect(screen.getByText('营养饮食')).toBeInTheDocument()
    expect(screen.getByText('心理健康')).toBeInTheDocument()

    // Check community section
    expect(screen.getByText('加入健康社区')).toBeInTheDocument()
    expect(screen.getByText('与百万用户一起追求健康生活')).toBeInTheDocument()

    // Check scroll indicator
    expect(screen.getByText('向下滚动')).toBeInTheDocument()
  })

  test('renders CTA buttons with correct links', () => {
    render(<HeroSection />)

    const startAssessmentLink = screen.getByText('开始健康评估').closest('a')
    const browseArticlesLink = screen.getByText('浏览文章').closest('a')

    expect(startAssessmentLink).toHaveAttribute('href', '/tools/health-assessment')
    expect(browseArticlesLink).toHaveAttribute('href', '/articles')
  })

  test('renders feature icons with correct styling', () => {
    render(<HeroSection />)

    // Check that feature section exists
    const fitnessElement = screen.getByText('健身运动')
    const nutritionElement = screen.getByText('营养饮食')
    const mentalHealthElement = screen.getByText('心理健康')

    expect(fitnessElement).toBeInTheDocument()
    expect(nutritionElement).toBeInTheDocument()
    expect(mentalHealthElement).toBeInTheDocument()
  })

  test('renders background elements', () => {
    const { container } = render(<HeroSection />)

    // Check for background gradient elements
    const backgroundElements = container.querySelectorAll('.animate-blob')
    expect(backgroundElements.length).toBeGreaterThanOrEqual(3)
  })

  test('renders user avatars in community section', () => {
    const { container } = render(<HeroSection />)

    // Check for user avatars
    const avatars = container.querySelectorAll('img[alt^="User"]')
    expect(avatars.length).toBe(4)
  })

  test('renders main hero image', () => {
    const { container } = render(<HeroSection />)

    const heroImage = container.querySelector('img[alt="Healthy Lifestyle"]')
    expect(heroImage).toBeInTheDocument()
    expect(heroImage).toHaveAttribute('src', expect.stringContaining('healthy%20lifestyle'))
  })

  test('applies correct CSS classes for styling', () => {
    const { container } = render(<HeroSection />)

    // Check main section has correct classes
    const section = container.querySelector('section')
    expect(section).toHaveClass('min-h-screen')
    expect(section).toHaveClass('bg-gradient-to-br')
    expect(section).toHaveClass('from-green-50')
    expect(section).toHaveClass('to-blue-50')
  })

  test('handles missing translation keys gracefully', () => {
    mockUseTranslations.mockImplementation(() => (key: string) => {
      // Return key itself for missing translations
      return key
    })

    render(<HeroSection />)

    // Component should still render without crashing
    expect(screen.getByText('tagline')).toBeInTheDocument()
  })
})
