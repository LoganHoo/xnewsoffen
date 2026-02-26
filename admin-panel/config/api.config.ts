export const API_CONFIG = {
  USER_API_URL: process.env.NEXT_PUBLIC_USER_API_URL || 'http://localhost:5006/api/v1',
  CONTENT_API_URL: process.env.NEXT_PUBLIC_CONTENT_API_URL || 'http://localhost:5001/api/v1',
  SEARCH_API_URL: process.env.NEXT_PUBLIC_SEARCH_API_URL || 'http://localhost:5003/api/v1',
  RECOMMENDATION_API_URL: process.env.NEXT_PUBLIC_RECOMMENDATION_API_URL || 'http://localhost:5004/api/v1',
  API_GATEWAY_URL: process.env.NEXT_PUBLIC_API_GATEWAY_URL || 'http://localhost:5005/api/v1',
} as const;

export const isDocker = process.env.NEXT_PUBLIC_DOCKER_ENV === 'true';

export const getApiUrl = (baseUrl: string, service: string) => {
  if (isDocker) {
    return `http://${service}:5001/api/v1`;
  }
  return baseUrl;
};
