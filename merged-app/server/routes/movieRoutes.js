const express = require("express");
const router = express.Router();

const {
    getMovies,
    createMovie,
    getMovieById
} = require("../controllers/movieController");

// GET  /api/movies
router.get("/", getMovies);

// GET  /api/movies/:id  (movie_id, not Mongo _id)
router.get("/:id", getMovieById);

// POST /api/movies/create
router.post("/create", createMovie);

module.exports = router;
