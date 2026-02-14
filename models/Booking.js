import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  sessionId: String,
  userId: String,        // NEW
  amount: Number,
  email: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Booking", bookingSchema);
