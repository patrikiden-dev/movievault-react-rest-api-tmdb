import { normalizeString } from './normalize-string';

export function normalizeEmail(value: string): string {
  const email = normalizeString(value, {
    trim: true,
    unicode: 'NFC',
  });

  const separator = email.lastIndexOf('@');

  if (separator === -1) {
    return email;
  }

  const localPart = email.slice(0, separator);
  const domain = email.slice(separator + 1);

  return `${localPart}@${domain.toLowerCase()}`;
}
