import { Link } from "react-router-dom";
import { IMAGE_URL } from "../api";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">

      <Link to={`/movie/${movie.id}`}>

        <img
          src={
            movie.poster_path
              ? IMAGE_URL + movie.poster_path
              : "https://placehold.co/300x450?text=No+Poster"
          }
          alt={movie.title}
        />

        <div className="movie-info">

          <h3>{movie.title}</h3>

          <p>⭐ {movie.vote_average?.toFixed(1)}/10</p>

          <p>
            {movie.release_date
              ? movie.release_date.substring(0, 4)
              : "Release date unavailable"}
          </p>

        </div>

      </Link>

    </div>
  );
}

export default MovieCard;