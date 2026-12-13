import { useSelector } from '@tanstack/react-store';

import { themeStore } from './theme.store';

export function useTheme() {
  return useSelector(themeStore, (state) => state.theme);
}
