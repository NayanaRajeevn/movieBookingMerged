import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPoster } from "../posterMap";

const API_BASE = process.env.REACT_APP_API_BASE_URL || "http://localhost:5000/api";

function Home() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_BASE}/movies`)
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => {
        console.log(err);
        setError("Could not load movies. Is the backend running?");
      });
  }, []);

  const featured = movies[0];

  return (
    <div className="home">
      {featured && (
        <section
          className="hero"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.2)), url(${getPoster(
              featured.movie_id,
              featured.posterUrl
            )})`,
          }}
        >
          <div className="hero-content">
            <h1>{featured.title}</h1>
            <p className="details">
              {featured.genre.join(" | ")}
              <br />
              {featured.releaseDate} • {featured.duration} min
            </p>
            <p className="description">{featured.description}</p>
            <button
              className="ticket"
              onClick={() => navigate(`/movie/${featured.movie_id}`)}
            >
              Book Tickets →
            </button>
          </div>
        </section>
      )}

      <section className="movies">
        <h2>Now Showing</h2>

        {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}

        <div className="cards">
          {movies.map((m) => (
            <div className="card" key={m.movie_id}>
              <img src={getPoster(m.movie_id, m.posterUrl)} alt={m.title} />
              <h3>{m.title}</h3>
              <button onClick={() => navigate(`/movie/${m.movie_id}`)}>
                Buy Tickets
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
