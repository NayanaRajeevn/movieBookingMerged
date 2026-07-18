const mongoose = require("mongoose");
const Show = require("../models/Show");
const Booking = require("../models/Booking");
const Movie = require("../models/Movie");

/**
 * Fake payment processor.
 * Swap this out for a real gateway later — everything downstream
 * (Booking model, routes, frontend) already treats this as a black box
 * that returns { success, paymentId }.
 */
function mockProcessPayment(amount) {
  if (amount <= 0) {
    return { success: false, paymentId: null };
  }
  // Simulate a 95% success rate so you can also test the failure path
  const success = Math.random() < 0.95;
  const paymentId = success
    ? "MOCK_PAY_" + Date.now() + "_" + Math.floor(Math.random() * 1e6)
    : null;
  return { success, paymentId };
}

/**
 * GET /api/movies/:movieId/shows
 * Lists bookable shows for a given Movie._id, so the frontend can go
 * from "browsing a movie" straight into "pick a showtime to book".
 */
exports.getShowsForMovie = async (req, res) => {
  try {
    const { movieId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(movieId)) {
      return res.status(400).json({ message: "Invalid movieId" });
    }

    const shows = await Show.find({ movie: movieId }).sort({ date: 1, time: 1 });
    return res.json(shows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET /api/shows/:showId/seats
 * Returns the seat map config + which seats are already booked,
 * so the frontend can render available/booked without hardcoding.
 */
exports.getSeatStatus = async (req, res) => {
  try {
    const { showId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(showId)) {
      return res.status(400).json({ message: "Invalid showId" });
    }

    const show = await Show.findById(showId).populate("movie");
    if (!show) {
      return res.status(404).json({ message: "Show not found" });
    }

    return res.json({
      showId: show._id,
      movie: show.movie, // full Movie document (title, posterUrl, etc.)
      theatre: show.theatre,
      date: show.date,
      time: show.time,
      rows: show.rows,
      seatsPerRow: show.seatsPerRow,
      pricePerSeat: show.pricePerSeat,
      bookedSeats: show.bookedSeats,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * POST /api/bookings
 * body: { showId: string, seats: string[] }
 * Requires auth (req.user.id set by verifyToken middleware).
 */
exports.createBooking = async (req, res) => {
  try {
    const { showId, seats } = req.body;
    const userId = req.user.id;

    if (!showId || !mongoose.Types.ObjectId.isValid(showId)) {
      return res.status(400).json({ message: "Invalid or missing showId" });
    }
    if (!Array.isArray(seats) || seats.length === 0) {
      return res.status(400).json({ message: "No seats selected" });
    }

    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ message: "Show not found" });
    }

    // Prevent double-booking: check requested seats against already-booked ones
    const alreadyTaken = seats.filter((s) => show.bookedSeats.includes(s));
    if (alreadyTaken.length > 0) {
      return res.status(409).json({
        message: "Some seats were just booked by someone else",
        conflictingSeats: alreadyTaken,
      });
    }

    const totalAmount = seats.length * show.pricePerSeat;

    // --- Mock payment step ---
    const paymentResult = mockProcessPayment(totalAmount);

    const booking = await Booking.create({
      user: userId,
      show: show._id,
      seats,
      totalAmount,
      paymentStatus: paymentResult.success ? "success" : "failed",
      paymentId: paymentResult.paymentId,
    });

    if (paymentResult.success) {
      // Only mark seats as booked if payment succeeded
      show.bookedSeats.push(...seats);
      await show.save();
    }

    return res.status(paymentResult.success ? 201 : 402).json({
      message: paymentResult.success
        ? "Booking confirmed"
        : "Payment failed, seats not reserved",
      booking,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET /api/bookings/:id
 */
exports.getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid booking id" });
    }

    const booking = await Booking.findById(id).populate({
      path: "show",
      populate: { path: "movie" },
    });
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Only the owning user can view their booking
    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    return res.json(booking);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET /api/bookings/mine
 */
exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate({ path: "show", populate: { path: "movie" } })
      .sort({ createdAt: -1 });

    return res.json(bookings);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
