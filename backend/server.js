const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const examRoutes = require("./routes/examRoutes");
const resultRoutes = require("./routes/resultRoutes");

const app = express();

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.get("/health", (req, res) => {
  res.json({ status: "Server is running" });
});

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/secure_exam";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    console.log("Make sure MongoDB is running on localhost:27017");
    process.exit(1);
  });

console.log("Registering routes...");
app.use("/api/auth", authRoutes);
app.use("/api/exam", examRoutes);

console.log("Registering result routes...");
app.use("/api/results", resultRoutes);

app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(500).json({ error: err.message });
});

app.use((req, res) => {
  console.log("404 Hit:", req.method, req.path);
  res.status(404).json({ error: "Route not found - SERVER_UPDATED_V3" });
});

app.listen(5001, () => {
  console.log("Server running on port 5001");
});
