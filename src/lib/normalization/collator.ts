import type { Locale } from '@/lib/i18n/locales';

export function createCollator(locale: Locale) {
  return new Intl.Collator(locale, {
    usage: 'sort',
    sensitivity: 'base',
    numeric: true,
  });
}

export function sortStrings(values: string[], locale: Locale): string[] {
  const collator = createCollator(locale);

  return [...values].sort(collator.compare);
}

export function compareStrings(
  first: string,
  second: string,
  locale: Locale
): number {
  return createCollator(locale).compare(
    first.normalize('NFC'),
    second.normalize('NFC')
  );
}
/*
Usage:
const products = [
  'Öl',
  'Apple',
  'Äpple',
  'Banana',
  'Ål',
];

sortStrings(products, 'sv-SE');

sortStrings(products, 'en-US');

The order will differ depending on the locale.

In Swedish, å, ä and ö are sorted after z. In English, those characters follow different collation rules.

The numeric: true option is also useful:

const products = [
  'Product 10',
  'Product 2',
  'Product 1',
];

sortStrings(products, 'en-US');

// Product 1
// Product 2
// Product 10
 */