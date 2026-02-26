'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { ThemeProvider } from 'next-themes';
import { IntlProvider } from 'react-intl';
import { AuthProvider } from '@/contexts/AuthContext';
import messages from '../messages/index.json';

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const [locale] = useState('zh');

  return (
    <ThemeProvider attribute="class" defaultTheme="system">
      <IntlProvider 
        locale={locale} 
        // @ts-expect-error - messages structure is nested but IntlProvider accepts it at runtime
        messages={messages[locale as 'zh' | 'en']} 
        onError={() => {}}
      >
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            {children}
          </AuthProvider>
        </QueryClientProvider>
      </IntlProvider>
    </ThemeProvider>
  );
}
