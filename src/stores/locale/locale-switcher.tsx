import { Languages, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui/button';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { useLocale } from './locale.hooks';
import { setLocale } from './locale.store';


const localeOptions = [
  {
    value: 'en-US',
    label: 'English (US)',
  },
  {
    value: 'sv-SE',
    label: 'Svenska',
  },
] as const;

export function LocaleSwitcher() {
  const locale = useLocale();
  const { t } = useTranslation('common');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" aria-label={t('language')} title={t('language')} />}
      >
        <Languages className="size-5" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t('language')}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {localeOptions.map((option) => (
            <DropdownMenuItem
              key={option.value}
              onClick={() => {
                setLocale(option.value);
              }}
            >
              {option.label}
              {locale === option.value && <Check className="ml-auto size-4" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
