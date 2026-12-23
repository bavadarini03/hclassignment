import { useEffect, useState } from "react";
import { fetchMovies } from "../api";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";

function Home() {

  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function loadGenres() {
      try {
        const data = await fetchMovies("/genre/movie/list");
        setGenres(data.genres || []);
      } catch {
        setError("Unable to load movie categories.");
      }
    }

    loadGenres();

  }, []);

  useEffect(() => {

    const timer = setTimeout(async () => {

      setLoading(true);
      setError("");

      try {

        let endpoint;

        if (search.trim()) {

          endpoint = `/search/movie?query=${encodeURIComponent(search)}`;

        } else if (category) {

          endpoint = `/discover/movie?with_genres=${category}`;

        } else {

          endpoint = "/movie/popular";

        }

        const data = await fetchMovies(endpoint);

        setMovies(data.results || []);

      } catch (err) {

        setError("Something went wrong. Please try again.");

        setMovies([]);

      } finally {

        setLoading(false);

      }

    }, 400);

    return () => clearTimeout(timer);

  }, [search, category]);

  return (

    <div className="home">

      <section className="hero">

        <h1>Discover Your Next Favourite Movie</h1>

        <p>Explore movies, ratings and recommendations.</p>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

      </section>

      <section className="categories">

        <button
          onClick={() => {
            setCategory("");
            setSearch("");
          }}
        >
          All Movies
        </button>

        {genres.map((genre) => (

          <button
            key={genre.id}
            onClick={() => {
              setCategory(String(genre.id));
              setSearch("");
            }}
          >
            {genre.name}
          </button>

        ))}

      </section>

      <h2 className="section-title">
        {search ? "Search Results" : "Popular Movies"}
      </h2>

      {loading ? (

        <Loader />

      ) : error ? (

        <p className="error">{error}</p>

      ) : movies.length === 0 ? (

        <p className="error">No movies found.</p>

      ) : (

        <div className="movie-grid">

          {movies.map((movie) => (

            <MovieCard
              key={movie.id}
              movie={movie}
            />

          ))}

        </div>

      )}

    </div>

  );
}

export default Home;