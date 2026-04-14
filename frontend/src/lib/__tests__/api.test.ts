import { Article, Category, SearchResult } from '@/types';

describe('Type Definitions', () => {
  it('should have valid Article type structure', () => {
    const article: Article = {
      id: 1,
      title: 'Test Article',
      summary: 'Test Summary',
      viewCount: 100,
      author: 'Test Author',
      coverImage: 'https://example.com/image.jpg',
      publishDate: '2024-01-01',
      content: 'Test Content',
      likeCount: 10
    };
    expect(article).toBeDefined();
    expect(article.id).toBe(1);
    expect(article.title).toBe('Test Article');
  });

  it('should have valid Category type structure', () => {
    const category: Category = {
      id: 1,
      name_en: 'Test Category',
      name_zh: '测试分类',
      slug: 'test-category'
    };
    expect(category).toBeDefined();
    expect(category.id).toBe(1);
    expect(category.name_en).toBe('Test Category');
    expect(category.name_zh).toBe('测试分类');
  });

  it('should have valid SearchResult type structure', () => {
    const searchResult: SearchResult = {
      query: 'test query',
      count: 5,
      articles: []
    };
    expect(searchResult).toBeDefined();
    expect(searchResult.query).toBe('test query');
    expect(searchResult.count).toBe(5);
  });
});
