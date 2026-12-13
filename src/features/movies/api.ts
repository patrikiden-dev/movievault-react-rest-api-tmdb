import axios from 'axios';

import { env } from '@/lib/env';
import { TMDB_BASE_URL } from '@/lib/constants';
import type { Locale } from '@/stores/locale/locale.schema';

import { MovieListSchema, MovieSchema } from './movie.schema';

const client = axios.create({ baseURL: TMDB_BASE_URL });

function authorizationHeaders(): { Authorization: string } {
  const token = env.VITE_TMDB_READ_TOKEN?.trim();
  if (!token) {
    throw new Error('TMDB is not configured. Add VITE_TMDB_READ_TOKEN to your .env file.');
  }

  return { Authorization: `Bearer ${token}` };
}

export async function getPopularMovies(locale: Locale, signal?: AbortSignal) {
  const response = await client.get<unknown>('/movie/popular', {
    headers: authorizationHeaders(),
    params: { language: locale },
    signal,
  });
  return MovieListSchema.parse(response.data).results;
}

export async function getMovie(movieId: number, locale: Locale, signal?: AbortSignal) {
  const response = await client.get<unknown>(`/movie/${String(movieId)}`, {
    headers: authorizationHeaders(),
    params: { language: locale },
    signal,
  });
  return MovieSchema.parse(response.data);
}
