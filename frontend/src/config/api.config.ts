export const API_CONFIG = {
  USER_API_URL: process.env.NEXT_PUBLIC_USER_SERVICE_URL,
  CONTENT_API_URL: process.env.NEXT_PUBLIC_CONTENT_SERVICE_URL,
  SEARCH_API_URL: process.env.NEXT_PUBLIC_SEARCH_SERVICE_URL,
  RECOMMENDATION_API_URL: process.env.NEXT_PUBLIC_RECOMMENDATION_API_URL,
  API_GATEWAY_URL: process.env.NEXT_PUBLIC_API_URL,
} as const;

export const isDocker = process.env.NEXT_PUBLIC_DOCKER_ENV === 'true';
export const isProduction = process.env.NODE_ENV === 'production';
export const isDevelopment = process.env.NODE_ENV === 'development';
export const isServer = typeof window === 'undefined';

export const getApiUrl = (envUrl: string | undefined, serviceName: string, defaultPort: number, apiPath: string) => {
  if (isServer && envUrl) {
    return envUrl;
  }

  if (isServer && isDocker) {
    return `http://${serviceName}:${defaultPort}`;
  }

  return `/api${apiPath}`;
};

export const API_URLS = {
  USER_API: getApiUrl(API_CONFIG.USER_API_URL, 'user-service', 5102, '/user'),
  CONTENT_API: getApiUrl(API_CONFIG.CONTENT_API_URL, 'content-service', 5101, '/content'),
  SEARCH_API: getApiUrl(API_CONFIG.SEARCH_API_URL, 'search-service', 5103, '/search'),
  RECOMMENDATION_API: getApiUrl(API_CONFIG.RECOMMENDATION_API_URL, 'recommendation-service', 5104, '/recommendation'),
  API_GATEWAY: getApiUrl(API_CONFIG.API_GATEWAY_URL, 'api-gateway', 5006, ''),
} as const;
