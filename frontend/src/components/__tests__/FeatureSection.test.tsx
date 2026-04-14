import React from 'react'
import { render, screen } from '@testing-library/react'
import FeatureSection from '../FeatureSection'

// Mock next-intl
jest.mock('next-intl', () => ({
  useTranslations: jest.fn()
}))

import { useTranslations } from 'next-intl'

describe('FeatureSection Component', () => {
  const mockUseTranslations = useTranslations as jest.Mock

  beforeEach(() => {
    jest.clearAllMocks()
    mockUseTranslations.mockImplementation(() => (key: string) => {
      const translations: Record<string, string> = {
        'title': '为什么选择我们',
        'description': '我们致力于为您提供最专业、最实用的健康资讯和服务',
        'professionalContent': '专业内容',
        'professionalContentDesc': '由资深医疗专家团队精心编写',
        'practicalTools': '实用工具',
        'practicalToolsDesc': '多种健康评估工具助您了解身体状况',
        'personalizedDiet': '个性化饮食',
        'personalizedDietDesc': '根据您的需求定制专属饮食方案',
        'mentalHealth': '心理健康',
        'mentalHealthDesc': '关注心理健康，提供专业的情绪管理指导',
        'activeCommunity': '活跃社区',
        'activeCommunityDesc': '与志同道合的朋友分享健康心得',
        'expertGuidance': '专家指导',
        'expertGuidanceDesc': '一对一专家咨询，解答您的健康疑问',
        'learnMore': '了解更多'
      }
      return translations[key] || key
    })
  })

  test('renders section title and description', () => {
    render(<FeatureSection />)

    expect(screen.getByText('为什么选择我们')).toBeInTheDocument()
    expect(screen.getByText('我们致力于为您提供最专业、最实用的健康资讯和服务')).toBeInTheDocument()
  })

  test('renders all 6 feature cards', () => {
    render(<FeatureSection />)

    // Check all feature titles are rendered
    expect(screen.getByText('专业内容')).toBeInTheDocument()
    expect(screen.getByText('实用工具')).toBeInTheDocument()
    expect(screen.getByText('个性化饮食')).toBeInTheDocument()
    expect(screen.getByText('心理健康')).toBeInTheDocument()
    expect(screen.getByText('活跃社区')).toBeInTheDocument()
    expect(screen.getByText('专家指导')).toBeInTheDocument()
  })

  test('renders all feature descriptions', () => {
    render(<FeatureSection />)

    expect(screen.getByText('由资深医疗专家团队精心编写')).toBeInTheDocument()
    expect(screen.getByText('多种健康评估工具助您了解身体状况')).toBeInTheDocument()
    expect(screen.getByText('根据您的需求定制专属饮食方案')).toBeInTheDocument()
    expect(screen.getByText('关注心理健康，提供专业的情绪管理指导')).toBeInTheDocument()
    expect(screen.getByText('与志同道合的朋友分享健康心得')).toBeInTheDocument()
    expect(screen.getByText('一对一专家咨询，解答您的健康疑问')).toBeInTheDocument()
  })

  test('renders learn more links for each feature', () => {
    render(<FeatureSection />)

    const learnMoreLinks = screen.getAllByText('了解更多')
    expect(learnMoreLinks).toHaveLength(6)

    // Check each link has correct href
    learnMoreLinks.forEach(link => {
      const anchor = link.closest('a')
      expect(anchor).toHaveAttribute('href', '#')
    })
  })

  test('renders feature icons', () => {
    const { container } = render(<FeatureSection />)

    // Check for Lucide icons (they render as SVG)
    const icons = container.querySelectorAll('svg')
    expect(icons.length).toBeGreaterThanOrEqual(6)
  })

  test('applies correct color classes to feature cards', () => {
    const { container } = render(<FeatureSection />)

    // Check for different background colors
    expect(container.querySelector('.bg-green-50')).toBeInTheDocument()
    expect(container.querySelector('.bg-blue-50')).toBeInTheDocument()
    expect(container.querySelector('.bg-purple-50')).toBeInTheDocument()
    expect(container.querySelector('.bg-pink-50')).toBeInTheDocument()
    expect(container.querySelector('.bg-amber-50')).toBeInTheDocument()
    expect(container.querySelector('.bg-indigo-50')).toBeInTheDocument()
  })

  test('renders cards in grid layout', () => {
    const { container } = render(<FeatureSection />)

    const grid = container.querySelector('.grid')
    expect(grid).toHaveClass('grid-cols-1')
    expect(grid).toHaveClass('md:grid-cols-2')
    expect(grid).toHaveClass('lg:grid-cols-3')
  })

  test('cards have hover effects', () => {
    const { container } = render(<FeatureSection />)

    const cards = container.querySelectorAll('[class*="hover:shadow-lg"]')
    expect(cards.length).toBe(6)

    cards.forEach(card => {
      expect(card.className).toContain('hover:-translate-y-1')
      expect(card.className).toContain('transition-all')
    })
  })

  test('handles missing translation keys gracefully', () => {
    mockUseTranslations.mockImplementation(() => (key: string) => key)

    render(<FeatureSection />)

    // Component should still render without crashing
    expect(screen.getByText('title')).toBeInTheDocument()
    expect(screen.getByText('description')).toBeInTheDocument()
  })

  test('section has correct styling', () => {
    const { container } = render(<FeatureSection />)

    const section = container.querySelector('section')
    expect(section).toHaveClass('py-20')
    expect(section).toHaveClass('bg-white')
  })
})
