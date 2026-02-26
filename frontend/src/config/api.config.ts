export const API_CONFIG = {
  USER_API_URL: process.env.NEXT_PUBLIC_USER_API_URL || 'http://localhost:5006',
  CONTENT_API_URL: process.env.NEXT_PUBLIC_CONTENT_API_URL || 'http://localhost:5001',
  SEARCH_API_URL: process.env.NEXT_PUBLIC_SEARCH_API_URL || 'http://localhost:5003',
  RECOMMENDATION_API_URL: process.env.NEXT_PUBLIC_RECOMMENDATION_API_URL || 'http://localhost:5004',
  API_GATEWAY_URL: process.env.NEXT_PUBLIC_API_GATEWAY_URL || 'http://localhost:5005',
} as const;

export const isDocker = process.env.NEXT_PUBLIC_DOCKER_ENV === 'true';

export const getApiUrl = (baseUrl: string, service: string) => {
  if (isDocker) {
    return `http://${service}:5001`;
  }
  return baseUrl;
};
