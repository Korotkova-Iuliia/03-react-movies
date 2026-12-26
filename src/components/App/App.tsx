import styles from './App.module.css';
import type { Movie } from '@/types/movie';
import { Toaster, toast } from 'sonner';
import { fetchMovies } from '@/services/movieService';
import { SearchBar } from '@/components/SearchBar/SearchBar';
import { Loader } from '@/components/Loader/Loader';
import { ErrorMessage } from '@/components/ErrorMessage/ErrorMessage';
import { MovieGrid } from '@/components/MovieGrid/MovieGrid';
import { useState } from 'react';

export function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const searchMovies = async (query: string) => {
    setMovies([]);
    setIsLoading(true);
    setIsError(false);
    try {
      const data = await fetchMovies(query);
      if (data.length === 0) {
        toast.error('No movies found for your request.');
        return;
      }
      setMovies(data);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };
  const selectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
  };
  return (
    <div className={styles.app}>
      <SearchBar onSubmit={searchMovies} />
      <main className={styles.container}>
        {isLoading && <Loader />}
        {isError && <ErrorMessage />}
        {movies.length > 0 && (
          <MovieGrid movies={movies} onSelect={selectMovie} />
        )}
      </main>
      {/* MovieModal */}
      <Toaster />
    </div>
  );
}
