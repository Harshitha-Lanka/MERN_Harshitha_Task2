import axios from "axios";
import { useState } from "react";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovies = async (searchTerm) => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`https://www.omdbapi.com/?apikey=${process.env.REACT_APP_OMDB_API_KEY}&s=${searchTerm || "avengers"}`);
      if (res.data.Response === "True") {
        console.log("API KEY:", process.env.REACT_APP_OMDB_API_KEY);

        setMovies(res.data.Search);
      } else {
        setMovies([]);
        setError("No movies found. Try another title.");
      }
    } catch (err) {
      setError("Something went wrong. Please check your internet or API key.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchMovies(query.trim() || "avengers");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3 text-center">🎬 Movie Search App (OMDb API)</h2>
      <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />
      
      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-danger">{error}</p>}

      <div className="row">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}
