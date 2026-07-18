import spiderman from "./images/spiderman.jpg";
import moana from "./images/moana.jpg";
import evildead from "./images/evildead.jpg";
import colony from "./images/colony.jpg";

const posterMap = {
  1: spiderman,
  2: moana,
  3: evildead,
  4: colony,
};

// Falls back to whatever posterUrl the movie doc carries (or nothing)
// if we don't have a local image for that movie_id.
export function getPoster(movieId, fallbackUrl) {
  return posterMap[movieId] || fallbackUrl || "";
}

export default posterMap;
