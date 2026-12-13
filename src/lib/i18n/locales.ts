export const locales = {
  'sv-SE': {
    label: 'Svenska',
    flag: '🇸🇪',
    currency: 'SEK',
  },
  'en-US': {
    label: 'English',
    flag: '🇺🇸',
    currency: 'USD',
  },
} as const;

export type Locale = keyof typeof locales;

export const defaultLocale: Locale = 'en-US';

export const supportedLocales = Object.keys(locales) as Locale[];

export function isLocale(value: string): value is Locale {
  return Object.hasOwn(locales, value);
}
