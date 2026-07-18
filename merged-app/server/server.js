require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const movieRoutes = require("./routes/movieRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

// --- Core middleware ---
app.use(cors());
app.use(express.json());

// --- Routes ---
app.use("/api/auth", authRoutes);       // /api/auth/register, /api/auth/login
app.use("/api/movies", movieRoutes);    // /api/movies, /api/movies/:id, /api/movies/create
app.use("/api", bookingRoutes);         // /api/movies/:movieId/shows, /api/shows/:showId/seats, /api/bookings...

// Health check
app.get("/", (req, res) => {
  res.send("Movie app backend is running");
});

// --- MongoDB connection + server start ---
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
