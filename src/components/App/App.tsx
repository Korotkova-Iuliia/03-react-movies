import styles from './App.module.css';
import type { Movie } from '@/types/movie';
import { Toaster, toast } from 'sonner';
import { fetchMovies } from '@/services/movieService';
import { SearchBar } from '@/components/SearchBar/SearchBar';
import { useState } from 'react';

export function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  // const [selectedMovie, setSelectedMovie] = useState(Movie | null);
  const searchMovies = async (query: string) => {
    setMovies([]);
    setIsLoading(true);
    setIsError(false);
    try {
      const data = await fetchMovies(query);
      console.log(data);
      if (data.length === 0) {
        toast.error('No movies found for your request.');
        return;
      }

      setMovies(data);
    } catch {
      const error = new Error();
      setIsError(true);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className={styles.app}>
      <SearchBar onSubmit={searchMovies} />
      <main className={styles.container}>
        {isLoading && <p>Load...</p>}
        {isError && <p>No movies found for your request.</p>}
        {/* Loader, ErrorMessage, MovieGrid */}

        {movies.length > 0 && (
          <ul>
            {movies.map((movie) => (
              <li key={movie.id}>
                <a href="" target="_blank">
                  {/* {movie.poster_path} */}
                  {movie.title}
                </a>
              </li>
            ))}
          </ul>
        )}
      </main>
      {/* MovieModal */}
      <Toaster />
    </div>
  );
}
