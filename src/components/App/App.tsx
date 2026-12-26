import styles from './App.module.css';
import type { Movie } from '@/types/movie';
import { Toaster } from 'sonner';
import { fetchMovies } from '@/services/movieService';
import { SearchBar } from '@/components/SearchBar/SearchBar';
import { useState } from 'react';

export function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  // const [isLoading, setIsLoading] = useState<boolean>(false);
  // const [isError, setIsError] = useState<boolean>(false);
  // const [selectedMovie, setSelectedMovie] = useState(Movie | null);
  const searchMovies = async (query: string) => {
    const data = await fetchMovies(query);
    setMovies(data);
  };
  return (
    <div className={styles.app}>
      <SearchBar onSubmit={searchMovies} />
      <main className={styles.container}>
        {/* Loader, ErrorMessage, MovieGrid */}
        {movies.length > 0 && (
          <ul>
            {movies.map((movie) => (
              <li key={movie.id}>{movie.title}</li>
            ))}
          </ul>
        )}
      </main>
      {/* MovieModal */}
      <Toaster />
    </div>
  );
}
