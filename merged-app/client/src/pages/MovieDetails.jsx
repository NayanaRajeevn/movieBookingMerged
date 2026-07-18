import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./MovieDetails.css";
import { getPoster } from "../posterMap";

const API_BASE = process.env.REACT_APP_API_BASE_URL || "http://localhost:5000/api";

function MovieDetails() {
  const { movieId } = useParams(); // this is movie_id (Number) from the URL, e.g. /movie/1
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [selectedShow, setSelectedShow] = useState(null);
  const [error, setError] = useState("");

  // Full movie list, for the sidebar switcher
  useEffect(() => {
    fetch(`${API_BASE}/movies`)
      .then((res) => res.json())
      .then(setMovies)
      .catch((err) => console.log(err));
  }, []);

  // The selected movie + its bookable shows, whenever the URL param changes
  useEffect(() => {
    setMovie(null);
    setShows([]);
    setSelectedShow(null);
    setError("");

    fetch(`${API_BASE}/movies/${movieId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Movie not found");
        return res.json();
      })
      .then((movieData) => {
        setMovie(movieData);
        // Show.movie references the Mongo _id, not the numeric movie_id
        return fetch(`${API_BASE}/movies/${movieData._id}/shows`);
      })
      .then((res) => res.json())
      .then((showList) => {
        setShows(showList);
        setSelectedShow(showList[0] || null);
      })
      .catch((err) => {
        console.log(err);
        setError("Could not load this movie.");
      });
  }, [movieId]);

  if (error) {
    return (
      <h2 style={{ color: "white", textAlign: "center", marginTop: "100px" }}>
        {error}
      </h2>
    );
  }

  if (!movie) {
    return (
      <h2 style={{ color: "white", textAlign: "center", marginTop: "100px" }}>
        Loading...
      </h2>
    );
  }

  return (
    <div className="container">
      {/* Movie Selection */}
      <div className="movie-list">
        {movies.map((m) => (
          <button
            key={m.movie_id}
            className={`movie-btn ${movie.movie_id === m.movie_id ? "active-movie" : ""}`}
            onClick={() => navigate(`/movie/${m.movie_id}`)}
          >
            {m.title}
          </button>
        ))}
      </div>

      {/* Movie Details */}
      <div className="details">
        <div className="poster">
          <img src={getPoster(movie.movie_id, movie.posterUrl)} alt={movie.title} />
        </div>

        <div className="info">
          <h1>{movie.title}</h1>

          <h3 className="rating">⭐ IMDb {movie.rating}/10</h3>

          <p className="meta">
            {movie.genre.join(" • ")}
            {" | "}
            {movie.duration} min
            {" | "}
            Release: {movie.releaseDate}
          </p>

          <p className="description">{movie.description}</p>
        </div>
      </div>

      {/* Showtime Selection */}
      <div className="date-section">
        <h2>Select a Showtime</h2>

        {shows.length === 0 && (
          <p style={{ color: "#aaa" }}>No shows scheduled for this movie yet.</p>
        )}

        <div className="dates">
          {shows.map((s) => {
            const selected = selectedShow?._id === s._id;
            return (
              <button
                key={s._id}
                className={selected ? "date active-date" : "date"}
                onClick={() => setSelectedShow(s)}
              >
                <span>{s.date}</span>
                <h3>{s.time}</h3>
                <span>{s.theatre}</span>
              </button>
            );
          })}
        </div>

        {selectedShow && (
          <div className="book-button-container">
            <button
              className="book-btn"
              onClick={() => navigate(`/booking/${selectedShow._id}`)}
            >
              🎟️ Book Ticket
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MovieDetails;
