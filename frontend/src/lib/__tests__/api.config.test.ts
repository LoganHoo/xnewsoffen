describe('API Configuration', () => {
  beforeEach(() => {
    jest.resetModules()
  })

  describe('API_CONFIG', () => {
    test('reads environment variables for API URLs', () => {
      process.env.NEXT_PUBLIC_USER_API_URL = 'http://user.example.com'
      process.env.NEXT_PUBLIC_CONTENT_API_URL = 'http://content.example.com'
      process.env.NEXT_PUBLIC_SEARCH_API_URL = 'http://search.example.com'
      process.env.NEXT_PUBLIC_RECOMMENDATION_API_URL = 'http://recommendation.example.com'
      process.env.NEXT_PUBLIC_API_GATEWAY_URL = 'http://gateway.example.com'

      const { API_CONFIG } = require('@/config/api.config')

      expect(API_CONFIG.USER_API_URL).toBe('http://user.example.com')
      expect(API_CONFIG.CONTENT_API_URL).toBe('http://content.example.com')
      expect(API_CONFIG.SEARCH_API_URL).toBe('http://search.example.com')
      expect(API_CONFIG.RECOMMENDATION_API_URL).toBe('http://recommendation.example.com')
      expect(API_CONFIG.API_GATEWAY_URL).toBe('http://gateway.example.com')
    })

    test('returns undefined when environment variables are not set', () => {
      delete process.env.NEXT_PUBLIC_USER_API_URL
      delete process.env.NEXT_PUBLIC_CONTENT_API_URL
      delete process.env.NEXT_PUBLIC_SEARCH_API_URL
      delete process.env.NEXT_PUBLIC_RECOMMENDATION_API_URL
      delete process.env.NEXT_PUBLIC_API_GATEWAY_URL

      const { API_CONFIG } = require('@/config/api.config')

      expect(API_CONFIG.USER_API_URL).toBeUndefined()
      expect(API_CONFIG.CONTENT_API_URL).toBeUndefined()
      expect(API_CONFIG.SEARCH_API_URL).toBeUndefined()
      expect(API_CONFIG.RECOMMENDATION_API_URL).toBeUndefined()
      expect(API_CONFIG.API_GATEWAY_URL).toBeUndefined()
    })
  })

  describe('Environment Detection', () => {
    test('detects Docker environment', () => {
      process.env.NEXT_PUBLIC_DOCKER_ENV = 'true'
      const { isDocker } = require('@/config/api.config')
      expect(isDocker).toBe(true)
    })

    test('detects non-Docker environment', () => {
      delete process.env.NEXT_PUBLIC_DOCKER_ENV
      const { isDocker } = require('@/config/api.config')
      expect(isDocker).toBe(false)
    })

    test('detects production environment', () => {
      process.env.NODE_ENV = 'production'
      const { isProduction } = require('@/config/api.config')
      expect(isProduction).toBe(true)
    })

    test('detects development environment', () => {
      process.env.NODE_ENV = 'development'
      const { isDevelopment } = require('@/config/api.config')
      expect(isDevelopment).toBe(true)
    })
  })

  describe('getApiUrl', () => {
    test('returns environment URL when provided', () => {
      const { getApiUrl } = require('@/config/api.config')
      const url = getApiUrl('http://api.example.com', 'service', 5001)
      expect(url).toBe('http://api.example.com')
    })

    test('returns Docker service URL in Docker environment', () => {
      process.env.NEXT_PUBLIC_DOCKER_ENV = 'true'
      const { getApiUrl } = require('@/config/api.config')
      const url = getApiUrl(undefined, 'my-service', 5001)
      expect(url).toBe('http://my-service:5001')
    })

    test('returns localhost URL in development environment', () => {
      process.env.NODE_ENV = 'development'
      delete process.env.NEXT_PUBLIC_DOCKER_ENV
      const { getApiUrl } = require('@/config/api.config')
      const url = getApiUrl(undefined, 'my-service', 5001)
      expect(url).toBe('http://localhost:5001')
    })

    test('warns in production when URL not configured', () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation(() => {})
      process.env.NODE_ENV = 'production'
      delete process.env.NEXT_PUBLIC_DOCKER_ENV
      const { getApiUrl } = require('@/config/api.config')
      
      const url = getApiUrl(undefined, 'my-service', 5001)
      
      expect(consoleSpy).toHaveBeenCalledWith('Warning: my-service API URL not configured for production')
      expect(url).toBe('http://my-service:5001')
      
      consoleSpy.mockRestore()
    })
  })

  describe('API_URLS', () => {
    test('generates correct URLs for all services', () => {
      process.env.NEXT_PUBLIC_USER_API_URL = 'http://user.example.com'
      process.env.NEXT_PUBLIC_CONTENT_API_URL = 'http://content.example.com'
      process.env.NEXT_PUBLIC_SEARCH_API_URL = 'http://search.example.com'
      process.env.NEXT_PUBLIC_RECOMMENDATION_API_URL = 'http://recommendation.example.com'
      process.env.NEXT_PUBLIC_API_GATEWAY_URL = 'http://gateway.example.com'

      const { API_URLS } = require('@/config/api.config')

      expect(API_URLS.USER_API).toBe('http://user.example.com')
      expect(API_URLS.CONTENT_API).toBe('http://content.example.com')
      expect(API_URLS.SEARCH_API).toBe('http://search.example.com')
      expect(API_URLS.RECOMMENDATION_API).toBe('http://recommendation.example.com')
      expect(API_URLS.API_GATEWAY).toBe('http://gateway.example.com')
    })

    test('uses default ports when URLs not configured', () => {
      delete process.env.NEXT_PUBLIC_USER_API_URL
      delete process.env.NEXT_PUBLIC_CONTENT_API_URL
      delete process.env.NEXT_PUBLIC_SEARCH_API_URL
      delete process.env.NEXT_PUBLIC_RECOMMENDATION_API_URL
      delete process.env.NEXT_PUBLIC_API_GATEWAY_URL
      process.env.NODE_ENV = 'development'

      const { API_URLS } = require('@/config/api.config')

      expect(API_URLS.USER_API).toBe('http://localhost:5006')
      expect(API_URLS.CONTENT_API).toBe('http://localhost:5001')
      expect(API_URLS.SEARCH_API).toBe('http://localhost:5003')
      expect(API_URLS.RECOMMENDATION_API).toBe('http://localhost:5004')
      expect(API_URLS.API_GATEWAY).toBe('http://localhost:5005')
    })
  })
})
