const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // adjust ref name if your teammate's User model is named differently
      required: true,
    },
    show: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Show",
      required: true,
    },
    seats: {
      type: [String], // e.g. ["A3", "A4"]
      required: true,
      validate: (v) => Array.isArray(v) && v.length > 0,
    },
    totalAmount: { type: Number, required: true },

    // Mock payment fields — swap paymentStatus logic for a real
    // gateway later (Razorpay/Stripe) without changing the schema.
    paymentStatus: {
      type: String,
      enum: ["pending", "success", "failed"],
      default: "pending",
    },
    paymentId: { type: String }, // fake transaction id for now
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
