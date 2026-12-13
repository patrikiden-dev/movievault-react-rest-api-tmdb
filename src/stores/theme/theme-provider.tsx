import { useEffect } from 'react';

import { getResolvedTheme, themeStore } from './theme.store';
import { useTheme } from './theme.hooks';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useTheme();

  useEffect(() => {
    const root = document.documentElement;

    function applyTheme() {
      const resolvedTheme = getResolvedTheme(themeStore.state.theme);

      root.classList.toggle('dark', resolvedTheme === 'dark');

      root.style.colorScheme = resolvedTheme;
    }

    applyTheme();

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    mediaQuery.addEventListener('change', applyTheme);

    return () => {
      mediaQuery.removeEventListener('change', applyTheme);
    };
  }, [theme]);

  return children;
}
