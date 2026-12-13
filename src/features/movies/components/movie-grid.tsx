import type { Movie } from '../movie.schema';
import { MovieCard } from './movie-card';

interface MovieGridProps {
  movies: Movie[];
  savedMovieIds: number[];
}

export function MovieGrid({ movies, savedMovieIds }: MovieGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} isSaved={savedMovieIds.includes(movie.id)} />
      ))}
    </div>
  );
}
