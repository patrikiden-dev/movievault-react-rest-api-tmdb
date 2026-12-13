import commonSV from '@/locales/sv-SE/common.json';
import navigationSV from '@/locales/sv-SE/navigation.json';
import validationSV from '@/locales/sv-SE/validation.json';
import watchlistSV from '@/locales/sv-SE/watchlist.json';
import commonEN from '@/locales/en-US/common.json';
import navigationEN from '@/locales/en-US/navigation.json';
import validationEN from '@/locales/en-US/validation.json';
import watchlistEN from '@/locales/en-US/watchlist.json';
import { defaultLocale } from './locales';
import { normalizeString } from '@/lib/normalization';

function normalizeTranslations<T>(value: T): T {
  if (typeof value === 'string') return normalizeString(value) as T;
  if (Array.isArray(value)) return value.map(normalizeTranslations) as T;
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, normalizeTranslations(entry)])
    ) as T;
  }
  return value;
}

export const defaultNS = 'common';

export const resources = {
  'sv-SE': {
    common: normalizeTranslations(commonSV),
    navigation: normalizeTranslations(navigationSV),
    validation: normalizeTranslations(validationSV),
    watchlist: normalizeTranslations(watchlistSV),
  },
  'en-US': {
    common: normalizeTranslations(commonEN),
    navigation: normalizeTranslations(navigationEN),
    validation: normalizeTranslations(validationEN),
    watchlist: normalizeTranslations(watchlistEN),
  },
} as const;

export const i18nConfig = {
  resources,
  defaultNS,
  fallbackLng: defaultLocale,
  supportedLngs: ['sv-SE', 'en-US'],
  ns: ['common', 'navigation', 'validation', 'watchlist'],
  load: 'currentOnly' as const,
  interpolation: {
    escapeValue: false,
  },
  returnNull: false,
  react: {
    useSuspense: false,
  },
};
