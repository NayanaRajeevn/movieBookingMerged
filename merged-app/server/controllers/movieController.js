const Movie = require("../models/Movie");

const getMovies = async (req, res) => {
    try {
        const movies = await Movie.find();
        res.status(200).send(movies);
    } catch (e) {
        console.log(e);
        res.status(400).send("Unable to fetch movies");
    }
};

const createMovie = async (req, res) => {

    const body = {
        movie_id: req.body.movie_id,
        title: req.body.title,
        rating: req.body.rating,
        genre: req.body.genre,
        duration: req.body.duration,
        releaseDate: req.body.releaseDate,
        description: req.body.description,
        posterUrl: req.body.posterUrl
    };

    try {
        const movie = await Movie.create(body);

        res.status(200).json({
            message: "Movie added successfully",
            movie
        });

    } catch (e) {
        console.log(e);
        res.status(400).send("Unable to add movie");
    }
};

const getMovieById = async (req, res) => {

    try {

        const id = req.params.id;

        const movie = await Movie.findOne({ movie_id: id });

        if (!movie) {
            return res.status(404).send("Movie not found");
        }

        res.status(200).send(movie);

    } catch (e) {

        console.log(e);

        res.status(400).send("Movie not found");

    }

};

module.exports = {
    getMovies,
    createMovie,
    getMovieById
};
