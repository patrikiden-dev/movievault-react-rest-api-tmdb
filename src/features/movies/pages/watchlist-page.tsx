import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

import { MovieGrid } from '../components/movie-grid';
import { useWatchlistMovies } from '../hooks/use-watchlist-movies';
import { useWatchlist } from '../stores/watchlist';

export default function WatchlistPage() {
  const { t } = useTranslation(['common', 'watchlist']);
  const savedMovieIds = useWatchlist();
  const { movies, isLoading, isError } = useWatchlistMovies();

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <h1 className="font-heading text-3xl font-bold">{t('watchlist:title')}</h1>
        <p className="mt-2 text-muted-foreground">{t('watchlist:description')}</p>
      </div>
      {isLoading && <p role="status">{t('common:loading')}</p>}
      {isError && <p role="alert" className="text-destructive">{t('common:error')}</p>}
      {!isLoading && savedMovieIds.length === 0 && (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          {t('watchlist:empty')} <Link className="text-primary underline" to="/">{t('common:browseMovies')}</Link>
        </p>
      )}
      {movies.length > 0 && <MovieGrid movies={movies} savedMovieIds={savedMovieIds} />}
    </main>
  );
}
