import type { Movie } from '@/types/movie';
type MoviesResponse = {
  results: Movie[];
};

export async function fetchMovies(query: string): Promise<Movie[]> {
  const params = new URLSearchParams({ query });
  const token = import.meta.env.VITE_TMDB_TOKEN;
  const url = `https://api.themoviedb.org/3/search/movie?${params}`;
  const options = {
    method: 'GET',
    headers: { accept: 'application/json', Authorization: `Bearer ${token}` },
  };

  const res = await fetch(url, options);
  if (!res.ok) {
    throw new Error(`Error ${res.status}`);
  }

  const data: MoviesResponse = await res.json();
  console.log(data);
  return data.results;
}
