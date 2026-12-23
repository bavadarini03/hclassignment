import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchMovies, IMAGE_URL } from "../api";
import Loader from "../components/Loader";

function MovieDetails() {

  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function getDetails() {

      try {

        const data = await fetchMovies(`/movie/${id}`);

        setMovie(data);

      } catch {

        setError("Unable to load movie details.");

      } finally {

        setLoading(false);

      }

    }

    getDetails();

  }, [id]);

  if (loading) return <Loader />;

  if (error) return <p className="error">{error}</p>;

  if (!movie) return <p>Movie not found.</p>;

  return (

    <div className="details-container">

      <img
        src={
          movie.poster_path
            ? IMAGE_URL + movie.poster_path
            : "https://placehold.co/300x450?text=No+Poster"
        }
        alt={movie.title}
      />

      <div className="details-info">

        <h1>{movie.title}</h1>

        <p>⭐ Rating: {movie.vote_average.toFixed(1)}/10</p>

        <p>Release Date: {movie.release_date}</p>

        <p>Runtime: {movie.runtime} minutes</p>

        <p>
          Genres: {movie.genres.map(g => g.name).join(", ")}
        </p>

        <h3>Overview</h3>

        <p>{movie.overview || "No description available."}</p>

        <Link to="/" className="back-button">
          ← Back to Movies
        </Link>

      </div>

    </div>

  );
}

export default MovieDetails;