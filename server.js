// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";

dotenv.config();

// Connect to MongoDB (Atlas via MONGO_URI or fallback)
if (process.env.MONGO_URI) {
  connectDB(); // your own helper that uses process.env.MONGO_URI
} else {
  await mongoose.connect("mongodb://127.0.0.1:27017/flowerBooking");
}

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// API routes
app.use("/api/services", serviceRoutes);
app.use("/api/bookings", bookingRoutes);

// Use env port for Vercel
const PORT = process.env.PORT || 5000;

// Only listen locally (Vercel will use the exported app)
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

// Export for Vercel
export default app;
