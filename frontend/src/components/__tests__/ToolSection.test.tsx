import React from 'react'
import { render, screen } from '@testing-library/react'
import ToolSection from '../ToolSection'

// Mock next-intl
jest.mock('next-intl', () => ({
  useTranslations: jest.fn()
}))

import { useTranslations } from 'next-intl'

describe('ToolSection Component', () => {
  const mockUseTranslations = useTranslations as jest.Mock

  beforeEach(() => {
    jest.clearAllMocks()
    mockUseTranslations.mockImplementation(() => (key: string) => {
      const translations: Record<string, string> = {
        'title': '健康工具箱',
        'description': '多种实用工具助您管理健康',
        'healthAssessment': '健康评估',
        'healthAssessmentDesc': '全面评估您的健康状况',
        'dietPlan': '饮食计划',
        'dietPlanDesc': '制定个性化饮食方案',
        'exerciseTracking': '运动追踪',
        'exerciseTrackingDesc': '记录和分析您的运动数据',
        'bmiCalculator': 'BMI计算器',
        'bmiCalculatorDesc': '快速计算身体质量指数',
        'mentalHealthAssessment': '心理健康评估',
        'mentalHealthAssessmentDesc': '关注您的心理健康状态',
        'healthyRoutine': '健康作息',
        'healthyRoutineDesc': '建立科学的生活作息',
        'useNow': '立即使用',
        'viewAllTools': '查看全部工具'
      }
      return translations[key] || key
    })
  })

  test('renders section title and description', () => {
    render(<ToolSection />)

    expect(screen.getByText('健康工具箱')).toBeInTheDocument()
    expect(screen.getByText('多种实用工具助您管理健康')).toBeInTheDocument()
  })

  test('renders all 6 tool cards', () => {
    render(<ToolSection />)

    expect(screen.getByText('健康评估')).toBeInTheDocument()
    expect(screen.getByText('饮食计划')).toBeInTheDocument()
    expect(screen.getByText('运动追踪')).toBeInTheDocument()
    expect(screen.getByText('BMI计算器')).toBeInTheDocument()
    expect(screen.getByText('心理健康评估')).toBeInTheDocument()
    expect(screen.getByText('健康作息')).toBeInTheDocument()
  })

  test('renders all tool descriptions', () => {
    render(<ToolSection />)

    expect(screen.getByText('全面评估您的健康状况')).toBeInTheDocument()
    expect(screen.getByText('制定个性化饮食方案')).toBeInTheDocument()
    expect(screen.getByText('记录和分析您的运动数据')).toBeInTheDocument()
    expect(screen.getByText('快速计算身体质量指数')).toBeInTheDocument()
    expect(screen.getByText('关注您的心理健康状态')).toBeInTheDocument()
    expect(screen.getByText('建立科学的生活作息')).toBeInTheDocument()
  })

  test('renders use now links for each tool', () => {
    render(<ToolSection />)

    const useNowLinks = screen.getAllByText('立即使用')
    expect(useNowLinks).toHaveLength(6)

    useNowLinks.forEach(link => {
      const anchor = link.closest('a')
      expect(anchor).toHaveAttribute('href', '/tools/health-assessment')
    })
  })

  test('renders view all tools button', () => {
    render(<ToolSection />)

    const viewAllButton = screen.getByText('查看全部工具')
    expect(viewAllButton).toBeInTheDocument()

    const anchor = viewAllButton.closest('a')
    expect(anchor).toHaveAttribute('href', '/tools/health-assessment')
  })

  test('renders tool icons', () => {
    const { container } = render(<ToolSection />)

    const icons = container.querySelectorAll('svg')
    expect(icons.length).toBeGreaterThanOrEqual(6)
  })

  test('applies gradient backgrounds to cards', () => {
    const { container } = render(<ToolSection />)

    expect(container.querySelector('.from-red-500')).toBeInTheDocument()
    expect(container.querySelector('.from-green-500')).toBeInTheDocument()
    expect(container.querySelector('.from-blue-500')).toBeInTheDocument()
    expect(container.querySelector('.from-purple-500')).toBeInTheDocument()
    expect(container.querySelector('.from-amber-500')).toBeInTheDocument()
    expect(container.querySelector('.from-indigo-500')).toBeInTheDocument()
  })

  test('renders cards in grid layout', () => {
    const { container } = render(<ToolSection />)

    const grid = container.querySelector('.grid')
    expect(grid).toHaveClass('grid-cols-1')
    expect(grid).toHaveClass('md:grid-cols-2')
    expect(grid).toHaveClass('lg:grid-cols-3')
  })

  test('cards have hover effects', () => {
    const { container } = render(<ToolSection />)

    const cards = container.querySelectorAll('[class*="hover:shadow-xl"]')
    expect(cards.length).toBeGreaterThanOrEqual(6)
  })

  test('section has gradient background', () => {
    const { container } = render(<ToolSection />)

    const section = container.querySelector('section')
    expect(section).toHaveClass('bg-gradient-to-b')
    expect(section).toHaveClass('from-green-50')
    expect(section).toHaveClass('to-white')
  })

  test('handles missing translation keys gracefully', () => {
    mockUseTranslations.mockImplementation(() => (key: string) => key)

    render(<ToolSection />)

    expect(screen.getByText('title')).toBeInTheDocument()
    expect(screen.getByText('description')).toBeInTheDocument()
  })
})
