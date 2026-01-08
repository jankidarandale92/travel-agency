const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// Schema (structure of data)
const bookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  destination: String,
  persons: Number,
  date: {
    type: Date,
    default: Date.now,
  },
});

// Model
const Booking = mongoose.model("Booking", bookingSchema);

// API Route
app.post("/book", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.json({ message: "Booking saved successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error saving booking" });
  }
});
// GET all bookings (Admin)
app.get("/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
});
// Delete booking
app.delete("/bookings/:id", async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting booking" });
  }
});

// Server start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Package Schema
const packageSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  image: String,
  days: Number,   
  createdAt: {
    type: Date,
    default: Date.now,
  },
});


// Package Model
const Package = mongoose.model("Package", packageSchema);


// Add a new package
app.post("/packages", async (req, res) => {
  try {
    const pkg = new Package(req.body);
    await pkg.save();
    res.json({ message: "Package added successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error adding package" });
  }
});

// Get all packages (for displaying on frontend)
app.get("/packages", async (req, res) => {
  try {
    const packages = await Package.find();
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: "Error fetching packages" });
  }
});

//delete package
app.delete("/packages/:id", async (req, res) => {
  try {
    await Package.findByIdAndDelete(req.params.id);
    res.json({ message: "Package deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete package" });
  }
});
