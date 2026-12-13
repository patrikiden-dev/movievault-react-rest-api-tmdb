export interface NormalizeStringOptions {
  trim?: boolean;
  collapseWhitespace?: boolean;
  unicode?: 'NFC' | 'NFD';
}

export function normalizeString(
  value: string,
  options: NormalizeStringOptions = {}
): string {
  const { trim = true, collapseWhitespace = false, unicode = 'NFC' } = options;

  let result = value.normalize(unicode);

  if (trim) {
    result = result.trim();
  }

  if (collapseWhitespace) {
    result = result.replace(/\s+/gu, ' ');
  }

  return result;
}
/*
Usage:
normalizeString('  Hello World  ');
// "Hello World"

normalizeString('  Hello   World  ', {
  collapseWhitespace: true,
});
// "Hello World"

normalizeString('café'.normalize('NFD'));
// This input is decomposed.

normalizeString('café');
// NFC representation
 */