import { createStore } from '@tanstack/react-store';

import { createStorage } from '@/lib/storage';
import { STORAGE_KEYS } from '@/lib/storage/storage-keys';

import { ThemeStateSchema, type Theme, type ThemeState } from './theme.schema';

const storage = createStorage<ThemeState>({
  key: STORAGE_KEYS.theme,
  schema: ThemeStateSchema,
  fallback: { theme: 'system' },
});

export const themeStore = createStore<ThemeState>(storage.get());

export function setTheme(theme: Theme): void {
  themeStore.setState(() => ({ theme }));

  storage.set({ theme });
}

export function getResolvedTheme(preference: Theme): 'light' | 'dark' {
  if (preference !== 'system') {
    return preference;
  }

  if (typeof window === 'undefined') {
    return 'light';
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}
