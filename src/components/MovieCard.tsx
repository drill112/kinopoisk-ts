import type { Movie } from "../types/Movie";

interface Props {
  movie: Movie;
}

function MovieCard({ movie }: Props) {
  return (
    <div className="card">
      <img src={movie.Poster} alt={movie.Title} />
      <div>
        <h2>{movie.Title}</h2>
        <p><b>Год:</b> {movie.Year}</p>
        <p><b>Рейтинг:</b> {movie.imdbRating}</p>
        <p><b>Длительность:</b> {movie.Runtime}</p>
        <p><b>Режиссер:</b> {movie.Director}</p>
        <p><b>Актеры:</b> {movie.Actors}</p>
        <p>{movie.Plot}</p>
      </div>
    </div>
  );
}

export default MovieCard;
