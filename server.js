import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Stripe from "stripe";
import mongoose from "mongoose";
import Booking from "./models/Booking.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

/* =============================
   MongoDB Connection
============================= */
mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");

mongoose.connection.once("open", () => {
  console.log("MongoDB connected");
});

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

/* =============================
   CREATE CHECKOUT SESSION
============================= */
app.post("/create-checkout-session", async (req, res) => {
  try {
    const { amount, userId } = req.body;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: "Travel Booking",
            },
            unit_amount: amount * 100,
          },
          quantity: 1,
        },
      ],
      mode: "payment",

      metadata: {
        userId,
      },

      success_url:
        "http://localhost:5173/payment-success?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "http://localhost:5173/payment-cancel",
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Stripe session creation failed" });
  }
});

/* =============================
   SAVE BOOKING AFTER SUCCESS
============================= */
app.post("/save-booking", async (req, res) => {
  try {
    const { sessionId } = req.body;

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    await Booking.create({
      sessionId,
      userId: session.metadata.userId,
      amount: session.amount_total / 100,
      email: session.customer_details?.email,
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Booking save failed" });
  }
});

/* =============================
   GET BOOKINGS BY USER
============================= */
app.get("/bookings/:userId", async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId }).sort({
      createdAt: -1,
    });

    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

/* =============================
   GET ALL BOOKINGS
============================= */
app.get("/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
/* =============================
   SIMPLE AUTH (TEMP)
============================= */

let users = [];

/* REGISTER */
app.post("/api/auth/register", (req, res) => {
  const { email, password } = req.body;

  const user = {
    id: Date.now().toString(),
    email,
    password,
  };

  users.push(user);

  res.json(user);
});

/* LOGIN */
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  res.json(user);
});
