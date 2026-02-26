import { Article, Category, SearchResult } from '@/types';

describe('Type Definitions', () => {
  it('should have valid Article type structure', () => {
    const article: Article = {
      id: 1,
      title: 'Test Article',
      summary: 'Test Summary',
      content: 'Test Content',
      author: 'Test Author',
      authorAvatar: 'https://example.com/avatar.jpg',
      categoryId: 1,
      categoryName: 'Test Category',
      imageUrl: 'https://example.com/image.jpg',
      publishDate: '2024-01-01',
      sourceUrl: 'https://example.com/source',
      readingTime: 5,
      views: 100,
      likes: 10,
      isFeatured: true,
      tags: ['test', 'health'],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    };
    expect(article).toBeDefined();
    expect(article.id).toBe(1);
    expect(article.title).toBe('Test Article');
  });

  it('should have valid Category type structure', () => {
    const category: Category = {
      id: 1,
      name: 'Test Category',
      slug: 'test-category',
      description: 'Test Description',
      icon: 'heart',
      color: '#ff0000',
      articleCount: 10,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    };
    expect(category).toBeDefined();
    expect(category.id).toBe(1);
    expect(category.name).toBe('Test Category');
  });

  it('should have valid SearchResult type structure', () => {
    const searchResult: SearchResult = {
      id: 1,
      title: 'Test Result',
      summary: 'Test Summary',
      categoryName: 'Test Category',
      publishDate: '2024-01-01',
      score: 0.95
    };
    expect(searchResult).toBeDefined();
    expect(searchResult.id).toBe(1);
    expect(searchResult.score).toBe(0.95);
  });
});
