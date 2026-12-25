import styles from './App.module.css';
import { Toaster } from 'sonner';
// import { fetchMovies } from '@/services/movieService';
import { SearchBar } from '@/components/SearchBar/SearchBar';
import { useState } from 'react';

export function App() {
  const [newSearch, setNewSeach] = useState('');
  const searchMovies = (query: string) => {
    console.log(query);
    console.log(newSearch);
    setNewSeach(query);
  };
  return (
    <div className={styles.app}>
      <Toaster />
      <SearchBar onSubmit={searchMovies} />
      <main className={styles.container}>
        {/* Loader, ErrorMessage, MovieGrid */}
      </main>
      {/* MovieModal */}
    </div>
  );
}
