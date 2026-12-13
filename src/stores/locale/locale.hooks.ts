import { useSelector } from '@tanstack/react-store';

import { localeStore } from './locale.store';

export function useLocale() {
  return useSelector(localeStore, (state) => state.locale);
}
