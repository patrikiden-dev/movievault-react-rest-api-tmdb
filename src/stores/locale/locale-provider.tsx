import { useEffect } from 'react';

import { useLocale } from './locale.hooks';
import { applyLocale } from './locale.store';

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useLocale();

  useEffect(() => {
    void applyLocale(locale);
  }, [locale]);

  return children;
}
