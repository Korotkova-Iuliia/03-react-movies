import styles from './SearchBar.module.css';
import { toast } from 'sonner';

type SearchBarProps = {
  onSubmit: (query: string) => void;
};

export function SearchBar({ onSubmit }: SearchBarProps) {
  const handleFormSubmit = (formData: FormData) => {
    const query = formData.get('query') as string;

    if (query === '') {
      toast.error('Please enter your search query.');
      return;
      //   return <p>`Please enter your search ${query}.`</p>;
    }
    onSubmit(query.trim());
    console.log(query);
  };
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a
          className={styles.link}
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by TMDB
        </a>
        <form className={styles.form} action={handleFormSubmit}>
          <input
            className={styles.input}
            type="text"
            name="query"
            autoComplete="off"
            placeholder="Search movies..."
            autoFocus
          />
          <button className={styles.button} type="submit">
            Search
          </button>
        </form>
      </div>
    </header>
  );
}
// Please enter your search query.
