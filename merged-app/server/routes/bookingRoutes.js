const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth");
const {
  getShowsForMovie,
  getSeatStatus,
  createBooking,
  getBookingById,
  getUserBookings,
} = require("../controllers/bookingController");

// Public: browse shows for a movie, then seat availability, before logging in
router.get("/movies/:movieId/shows", getShowsForMovie);
router.get("/shows/:showId/seats", getSeatStatus);

// Protected: requires a logged-in user
router.post("/bookings", verifyToken, createBooking);
router.get("/bookings/mine", verifyToken, getUserBookings);
router.get("/bookings/:id", verifyToken, getBookingById);

module.exports = router;

/**
 * In your main server.js, mount this with:
 *   const bookingRoutes = require("./routes/bookingRoutes");
 *   app.use("/api", bookingRoutes);
 *
 * Resulting endpoints:
 *   GET  /api/movies/:movieId/shows
 *   GET  /api/shows/:showId/seats
 *   POST /api/bookings
 *   GET  /api/bookings/mine
 *   GET  /api/bookings/:id
 */
