import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?apikey=${process.env.REACT_APP_OMDB_API_KEY}&i=${id}&plot=full`)
      .then((res) => {
        setMovie(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <h4 className="text-center mt-5">Loading...</h4>;
  if (!movie) return <h4 className="text-center mt-5">Movie not found</h4>;

  return (
    <div className="container mt-4 text-center">
      <h2>{movie.Title}</h2>
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
        alt={movie.Title}
        className="img-fluid rounded shadow"
      />
      <p className="mt-3">{movie.Plot}</p>
      <p>⭐ Rating: {movie.imdbRating}</p>
      <p>🎭 Genre: {movie.Genre}</p>
      <p>📅 Released: {movie.Released}</p>
      <p>🎬 Director: {movie.Director}</p>
    </div>
  );
}
