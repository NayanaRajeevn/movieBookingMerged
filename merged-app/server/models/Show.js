const mongoose = require("mongoose");

const showSchema = new mongoose.Schema(
  {
    // Linked to a real Movie document instead of a free-text title,
    // so a booking always ties back to a movie the user actually browsed.
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: true,
    },

    theatre: { type: String, required: true },
    date: { type: String, required: true }, // e.g. "2026-07-20"
    time: { type: String, required: true }, // e.g. "19:30"

    // Seat map configuration
    rows: { type: [String], default: ["A", "B", "C", "D", "E", "F", "G", "H"] },
    seatsPerRow: { type: Number, default: 9 },

    pricePerSeat: { type: Number, default: 250 },

    // Seats already booked for this show, e.g. ["A3", "A4", "B6"]
    bookedSeats: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Show", showSchema);
