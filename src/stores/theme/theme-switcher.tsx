import { Monitor, Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui/button';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { useTheme } from './theme.hooks';
import { setTheme } from './theme.store';
import { ThemeSchema } from './theme.schema';

const themeOptions = [
  {
    value: 'light',
    icon: Sun,
  },
  {
    value: 'dark',
    icon: Moon,
  },
  {
    value: 'system',
    icon: Monitor,
  },
] as const;

export function ThemeSwitcher() {
  const theme = useTheme();
  const { t } = useTranslation('common');

  const currentOption = themeOptions.find((option) => option.value === theme);

  const CurrentIcon = currentOption?.icon ?? Sun;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon" aria-label={t('theme')} title={t('theme')} />
        }
      >
        <CurrentIcon className="size-5" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t('theme')}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup
            value={theme}
            onValueChange={(value) => {
              const result = ThemeSchema.safeParse(value);
              if (result.success) setTheme(result.data);
            }}
          >
            {themeOptions.map((option) => {
              const Icon = option.icon;

              return (
                <DropdownMenuRadioItem key={option.value} value={option.value}>
                  <Icon className="mr-2 size-4" />
                  {t(`themes.${option.value}`)}
                </DropdownMenuRadioItem>
              );
            })}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
