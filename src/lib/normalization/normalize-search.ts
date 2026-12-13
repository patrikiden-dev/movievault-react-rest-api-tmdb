import type { Locale } from '@/lib/i18n/locales';
import { normalizeString } from './normalize-string';

export function normalizeSearchText(value: string, locale: Locale): string {
  return normalizeString(value, {
    trim: true,
    collapseWhitespace: true,
    unicode: 'NFC',
  }).toLocaleLowerCase(locale);
}

/*
Usage:
normalizeSearchText('  HELLO WORLD ', 'en-US');
// "hello world"

normalizeSearchText('  PRODUKTER ', 'sv-SE');
// "produkter"

normalizeSearchText('ÄPPLE', 'sv-SE');
// "äpple"
 */