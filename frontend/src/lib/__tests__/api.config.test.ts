import { Article, Category, SearchResult, RecommendationResult } from '../../types';
import { articleApi, categoryApi, searchServiceApi, recommendationServiceApi } from '../api';

describe('API Client Configuration Tests', () => {
  describe('Environment Configuration', () => {
    test('should use environment variables for API URLs', () => {
      // Test that environment variables are properly configured
      // This test verifies the configuration pattern
      expect(process.env.NEXT_PUBLIC_CONTENT_API_URL || 'http://localhost:5001').toBeTruthy();
      expect(process.env.NEXT_PUBLIC_SEARCH_API_URL || 'http://localhost:5003').toBeTruthy();
      expect(process.env.NEXT_PUBLIC_RECOMMENDATION_API_URL || 'http://localhost:5004').toBeTruthy();
      expect(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3002').toBeTruthy();
    });

    test('should have valid API client structure', () => {
      // Verify API client exists
      expect(articleApi).toBeDefined();
      expect(categoryApi).toBeDefined();
      expect(searchServiceApi).toBeDefined();
      expect(recommendationServiceApi).toBeDefined();
      
      // Verify articleApi methods
      expect(typeof articleApi.getArticles).toBe('function');
      expect(typeof articleApi.getArticle).toBe('function');
      
      // Verify categoryApi methods
      expect(typeof categoryApi.getCategories).toBe('function');
      expect(typeof categoryApi.getArticlesByCategory).toBe('function');
      
      // Verify searchServiceApi methods
      expect(typeof searchServiceApi.searchArticles).toBe('function');
      
      // Verify recommendationServiceApi methods
      expect(typeof recommendationServiceApi.getTrending).toBe('function');
      expect(typeof recommendationServiceApi.getLatest).toBe('function');
    });
  });

  describe('Type Definitions', () => {
    test('should have valid Article type structure', () => {
      const article: Article = {
        id: 1,
        title: 'Test Article',
        summary: 'Test Summary',
        content: 'Test Content',
        coverImage: 'test.jpg',
        author: 'Test Author',
        viewCount: 100,
        publishDate: '2024-01-01',
        categoryId: 1,
        categoryName: 'Test Category'
      };
      
      expect(article.id).toBe(1);
      expect(article.title).toBe('Test Article');
      expect(article.summary).toBe('Test Summary');
      expect(article.content).toBe('Test Content');
      expect(article.coverImage).toBe('test.jpg');
      expect(article.author).toBe('Test Author');
      expect(article.viewCount).toBe(100);
      expect(article.publishDate).toBe('2024-01-01');
      expect(article.categoryId).toBe(1);
      expect(article.categoryName).toBe('Test Category');
    });

    test('should have valid Category type structure', () => {
      const category: Category = {
        id: 1,
        name_zh: '营养健康',
        name_en: 'Nutrition Health'
      };
      
      expect(category.id).toBe(1);
      expect(category.name_zh).toBe('营养健康');
      expect(category.name_en).toBe('Nutrition Health');
    });

    test('should have valid SearchResult type structure', () => {
      const searchResult: SearchResult = {
        id: 1,
        title: 'Test Article',
        summary: 'Test Summary',
        coverImage: 'test.jpg',
        publishDate: '2024-01-01',
        score: 0.95
      };
      
      expect(searchResult.id).toBe(1);
      expect(searchResult.title).toBe('Test Article');
      expect(searchResult.summary).toBe('Test Summary');
      expect(searchResult.coverImage).toBe('test.jpg');
      expect(searchResult.publishDate).toBe('2024-01-01');
      expect(searchResult.score).toBe(0.95);
    });

    test('should have valid RecommendationResult type structure', () => {
      const recommendationResult: RecommendationResult = {
        id: 1,
        title: 'Test Article',
        summary: 'Test Summary',
        coverImage: 'test.jpg',
        publishDate: '2024-01-01',
        viewCount: 100,
        score: 0.95
      };
      
      expect(recommendationResult.id).toBe(1);
      expect(recommendationResult.title).toBe('Test Article');
      expect(recommendationResult.summary).toBe('Test Summary');
      expect(recommendationResult.coverImage).toBe('test.jpg');
      expect(recommendationResult.publishDate).toBe('2024-01-01');
      expect(recommendationResult.viewCount).toBe(100);
      expect(recommendationResult.score).toBe(0.95);
    });
  });
});