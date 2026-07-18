const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
    movie_id: {
        type: Number,
        unique: true,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true
    },
    genre: {
        type: [String],
        required: true
    },
    duration: {
        type: Number,
        required: true
    },
    releaseDate: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    posterUrl: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("Movie", movieSchema);
