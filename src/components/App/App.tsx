import styles from './App.module.css';
// import { fetchMovies } from '@/services/movieService';
import { SeachBar } from '@/components/SearchBar/SearchBar';

export function App() {
  return (
    <div className={styles.app}>
      <SeachBar />
    </div>
  );
}
