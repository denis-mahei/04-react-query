import type { Movie } from '../../types/movie.ts';

import css from './MovieGrid.module.css';

interface MoviesProps {
  movie: Movie[];
  open: (movie: Movie) => void;
}

const MovieGrid = ({ movie, open }: MoviesProps) => {
  return (
    <ul className={css.grid}>
      {movie.map((m) => (
        <li key={m.id}>
          <div className={css.card}>
            <img
              className={css.image}
              src={
                m.poster_path
                  ? `https://image.tmdb.org/t/p/w500/${m.poster_path}`
                  : '/placeholder.png'
              }
              alt={m.title}
              loading="lazy"
              onClick={() => open(m)}
            />
            <h2 className={css.title}>{m.title}</h2>
          </div>
        </li>
      ))}
    </ul>
  );
};
export default MovieGrid;
