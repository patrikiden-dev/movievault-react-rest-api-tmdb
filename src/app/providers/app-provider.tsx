import type { ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/query/query-client';
import { ThemeProvider } from '@/stores/theme/theme-provider';
import { LocaleProvider } from '@/stores/locale/locale-provider';

interface Props {
  children: ReactNode;
}

export function AppProvider({ children }: Props) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LocaleProvider>{children}</LocaleProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
