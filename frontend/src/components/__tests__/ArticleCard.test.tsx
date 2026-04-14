import React from 'react'
import { render, screen } from '@testing-library/react'
import ArticleCard from '../ArticleCard'

describe('ArticleCard Component', () => {
  const mockArticle = {
    id: 'test-article-001',
    title: '如何保持健康的生活方式',
    summary: '健康的生活方式包括均衡饮食、规律运动和充足睡眠。本文将详细介绍如何建立健康的生活习惯。',
    coverImage: 'https://example.com/image.jpg',
    author: '张医生',
    viewCount: 1234,
    publishDate: '2024-01-15'
  }

  test('renders article card with all props', () => {
    render(<ArticleCard {...mockArticle} />)

    expect(screen.getByText(mockArticle.title)).toBeInTheDocument()
    expect(screen.getByText(mockArticle.summary)).toBeInTheDocument()
    expect(screen.getByText(`${mockArticle.viewCount} 阅读`)).toBeInTheDocument()
  })

  test('renders article image with correct src', () => {
    render(<ArticleCard {...mockArticle} />)

    const image = screen.getByAltText(mockArticle.title)
    expect(image).toHaveAttribute('src', mockArticle.coverImage)
  })

  test('renders default image when coverImage is not provided', () => {
    const articleWithoutImage = { ...mockArticle, coverImage: undefined }
    render(<ArticleCard {...articleWithoutImage} />)

    const image = screen.getByAltText(mockArticle.title)
    expect(image).toHaveAttribute('src', expect.stringContaining('text2image'))
  })

  test('renders publish date in correct format', () => {
    render(<ArticleCard {...mockArticle} />)

    const expectedDate = new Date(mockArticle.publishDate).toLocaleDateString('zh-CN')
    expect(screen.getAllByText(expectedDate)).toHaveLength(2) // One in overlay, one in meta
  })

  test('renders read more link with correct href', () => {
    render(<ArticleCard {...mockArticle} />)

    const readMoreLink = screen.getByText('阅读全文').closest('a')
    expect(readMoreLink).toHaveAttribute('href', `/zh/articles/${mockArticle.id}`)
  })

  test('renders view count icon and text', () => {
    render(<ArticleCard {...mockArticle} />)

    expect(screen.getByText('1234 阅读')).toBeInTheDocument()
  })

  test('renders calendar icon for date', () => {
    const { container } = render(<ArticleCard {...mockArticle} />)

    const calendarIcons = container.querySelectorAll('svg')
    expect(calendarIcons.length).toBeGreaterThanOrEqual(2) // Eye and Calendar icons
  })

  test('applies hover effects to card', () => {
    const { container } = render(<ArticleCard {...mockArticle} />)

    const card = container.firstChild
    expect(card).toHaveClass('hover:shadow-xl')
    expect(card).toHaveClass('hover:-translate-y-1')
  })

  test('applies hover scale effect to image', () => {
    const { container } = render(<ArticleCard {...mockArticle} />)

    const image = container.querySelector('img')
    expect(image).toHaveClass('hover:scale-110')
    expect(image).toHaveClass('transition-transform')
  })

  test('truncates long title with line-clamp', () => {
    render(<ArticleCard {...mockArticle} />)

    const title = screen.getByText(mockArticle.title)
    expect(title).toHaveClass('line-clamp-2')
  })

  test('truncates long summary with line-clamp', () => {
    render(<ArticleCard {...mockArticle} />)

    const summary = screen.getByText(mockArticle.summary)
    expect(summary).toHaveClass('line-clamp-3')
  })

  test('renders date overlay on image', () => {
    const { container } = render(<ArticleCard {...mockArticle} />)

    const dateOverlay = container.querySelector('.absolute.top-4.right-4')
    expect(dateOverlay).toBeInTheDocument()
  })

  test('handles different date formats', () => {
    const articleWithDifferentDate = { ...mockArticle, publishDate: '2024-12-25' }
    render(<ArticleCard {...articleWithDifferentDate} />)

    const expectedDate = new Date('2024-12-25').toLocaleDateString('zh-CN')
    expect(screen.getAllByText(expectedDate)[0]).toBeInTheDocument()
  })

  test('renders arrow icon in read more link', () => {
    const { container } = render(<ArticleCard {...mockArticle} />)

    const arrowIcon = container.querySelector('a svg')
    expect(arrowIcon).toBeInTheDocument()
  })
})
