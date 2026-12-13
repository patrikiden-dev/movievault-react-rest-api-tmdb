import { Link, NavLink } from 'react-router';
import { useTranslation } from 'react-i18next';

import { ThemeSwitcher } from '@/stores/theme/theme-switcher';
import { LocaleSwitcher } from '@/stores/locale/locale-switcher';

export function Navbar() {
  const { t } = useTranslation(['common', 'navigation']);

  return (
    <header className="border-b bg-background/95">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label={t('navigation:main')}>
        <Link className="font-heading text-lg font-bold tracking-tight" to="/">MovieVault</Link>
        <div className="flex items-center gap-1 sm:gap-3">
          <NavLink className={({ isActive }) => `rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`} to="/">
            {t('common:movies')}
          </NavLink>
          <NavLink className={({ isActive }) => `rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`} to="/watchlist">
            {t('common:watchlist')}
          </NavLink>
          <LocaleSwitcher />
          <ThemeSwitcher />
        </div>
      </nav>
    </header>
  );
}
