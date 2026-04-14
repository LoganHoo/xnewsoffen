const isDevelopment = process.env.NODE_ENV === 'development';

const logger = {
  error: (context: string, message: string, data?: unknown) => {
    if (isDevelopment) {
      console.error(`[${context}]`, message, data ?? '');
    }
  },

  warn: (context: string, message: string, data?: unknown) => {
    if (isDevelopment) {
      console.warn(`[${context}]`, message, data ?? '');
    }
  },

  info: (context: string, message: string, data?: unknown) => {
    if (isDevelopment) {
      console.log(`[${context}]`, message, data ?? '');
    }
  },

  debug: (context: string, message: string, data?: unknown) => {
    if (isDevelopment) {
      console.debug(`[${context}]`, message, data ?? '');
    }
  },
};

export default logger;
