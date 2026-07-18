// seed.js
// Run with: npm run seed
// Creates sample Movie + linked Show documents so the app has data
// to browse and book against immediately.

require("dotenv").config();
const mongoose = require("mongoose");
const Movie = require("./models/Movie");
const Show = require("./models/Show");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/movie_app";

const movies = [
  {
    movie_id: 1,
    title: "Spider-Man: Brand New Day",
    rating: 8.2,
    genre: ["Action", "Adventure", "Sci-Fi"],
    duration: 145,
    releaseDate: "2026-07-01",
    description:
      "Peter Parker devotes his life to protecting New York City as a full-time Spider-Man, even as a strange new pattern of crimes gives rise to one of the most powerful threats he's ever faced.",
    posterUrl: "spiderman.jpg",
  },
  {
    movie_id: 2,
    title: "Moana",
    rating: 7.6,
    genre: ["Animation", "Adventure", "Family"],
    duration: 107,
    releaseDate: "2016-11-23",
    description: "A young girl sets sail across the Pacific to save her people.",
    posterUrl: "moana.jpg",
  },
  {
    movie_id: 3,
    title: "Evil Dead",
    rating: 7.5,
    genre: ["Horror"],
    duration: 91,
    releaseDate: "2013-04-05",
    description: "Five friends holed up in a remote cabin awaken an unspeakable evil.",
    posterUrl: "evildead.jpg",
  },
  {
    movie_id: 4,
    title: "Colony",
    rating: 6.9,
    genre: ["Sci-Fi", "Drama"],
    duration: 118,
    releaseDate: "2025-03-14",
    description: "A family fights to survive in a world reshaped by an alien occupation.",
    posterUrl: "colony.jpg",
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");

    await Movie.deleteMany({});
    await Show.deleteMany({});

    const createdMovies = await Movie.insertMany(movies);
    console.log(`Created ${createdMovies.length} movies`);

    const shows = await Show.insertMany([
      {
        movie: createdMovies[0]._id,
        theatre: "PVR Cinemas",
        date: "2026-07-20",
        time: "19:30",
        pricePerSeat: 250,
      },
      {
        movie: createdMovies[1]._id,
        theatre: "INOX",
        date: "2026-07-21",
        time: "16:00",
        pricePerSeat: 200,
      },
    ]);

    console.log(`Created ${shows.length} shows`);
    shows.forEach((s) =>
      console.log(`  Show ${s._id.toString()} -> movie ${s.movie.toString()}`)
    );

    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exit(1);
  }
}

seed();
