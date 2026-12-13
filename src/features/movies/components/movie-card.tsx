import { useTranslation } from 'react-i18next';
import { Bookmark, BookmarkCheck, Star } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { TMDB_IMAGE_URL } from '@/lib/constants';

import type { Movie } from '../movie.schema';
import { toggleWatchlist } from '../stores/watchlist';

interface MovieCardProps {
  movie: Movie;
  isSaved: boolean;
}

export function MovieCard({ movie, isSaved }: MovieCardProps) {
  const { t } = useTranslation(['common', 'watchlist']);
  const year = movie.release_date.slice(0, 4);

  return (
    <article className="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
      <div className="relative aspect-[2/3] bg-muted">
        {movie.poster_path ? (
          <img
            className="h-full w-full object-cover"
            src={`${TMDB_IMAGE_URL}/w500${movie.poster_path}`}
            alt={t('common:posterAlt', { title: movie.title })}
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
            {t('common:noPoster')}
          </div>
        )}
        <Button
          className="absolute right-3 top-3 bg-background/90 shadow-sm"
          variant="ghost"
          size="icon"
          aria-label={isSaved ? t('watchlist:remove') : t('watchlist:add')}
          title={isSaved ? t('watchlist:remove') : t('watchlist:add')}
          aria-pressed={isSaved}
          onClick={() => {
            toggleWatchlist(movie.id);
          }}
        >
          {isSaved ? <BookmarkCheck /> : <Bookmark />}
        </Button>
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="line-clamp-2 font-heading text-base font-semibold">{movie.title}</h2>
          {year && <span className="shrink-0 text-sm text-muted-foreground">{year}</span>}
        </div>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <Star className="size-4 fill-current text-amber-500" aria-hidden="true" />
          {movie.vote_average.toFixed(1)}
        </p>
        <p className="line-clamp-3 min-h-15 text-sm text-muted-foreground">
          {movie.overview || t('common:noOverview')}
        </p>
      </div>
    </article>
  );
}
