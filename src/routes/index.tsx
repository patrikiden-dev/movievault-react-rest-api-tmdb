import { useTranslation } from 'react-i18next';

import { MovieGrid, usePopularMovies, useWatchlist } from '@/features/movies';

export default function HomePage() {
  const { t } = useTranslation('common');
  const { data: movies = [], isPending, isError, error } = usePopularMovies();
  const savedMovieIds = useWatchlist();

  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <section className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">MovieVault</p>
        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">{t('welcome')}</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">{t('homeDescription')}</p>
      </section>
      <section className="space-y-5">
        <h2 className="font-heading text-2xl font-semibold">{t('popularMovies')}</h2>
        {isPending && <p role="status">{t('loading')}</p>}
        {isError && <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-destructive">{error.message}</p>}
        {!isPending && !isError && movies.length > 0 && (
          <MovieGrid movies={movies} savedMovieIds={savedMovieIds} />
        )}
      </section>
    </main>
  );
}
