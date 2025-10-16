import { Link } from "react-router-dom";


export default function MovieCard({ movie }) {
  return (
    <div className="col-md-3 mb-4">
      <div className="card shadow-sm">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
          alt={movie.Title}
          className="card-img-top"
        />
        <div className="card-body text-center">
          <h5 className="card-title">{movie.Title}</h5>
          <p>{movie.Year}</p>
          <Link to={`/movie/${movie.imdbID}`} className="btn btn-primary btn-sm">
            Details
          </Link>
        </div>
      </div>
    </div>
  );
}
