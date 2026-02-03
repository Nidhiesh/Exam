const express = require("express");
const router = express.Router();
console.log("Loading resultRoutes.js...");
const Result = require("../models/Result");

router.post("/add-result", async (req, res) => {
  try {
    const { name, email, score, totalQuestions } = req.body;

    const newResult = new Result({
      name,
      email,
      score,
      totalQuestions
    });

    await newResult.save();

    res.json({
      success: true,
      message: "Result stored successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

router.get("/all-results", async (req, res) => {
  try {
    const results = await Result.find().sort({ date: -1 });
    res.json({
      success: true,
      results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

module.exports = router;
