const express = require("express");
const Result = require("../models/Result");
const Exam = require("../models/Exam");
const User = require("../models/User");
const router = express.Router();

router.post("/create", async (req, res) => {
  try {
    const { title, duration, question, options, correctAnswer } = req.body;

    const exam = await Exam.create({
      title,
      duration,
      question,
      options,
      correctAnswer
    });

    res.json({ success: true, exam });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});


router.get("/all", async (req, res) => {
  try {
    const exams = await Exam.find();
    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) {
      return res.status(404).json({ message: "Exam not found" });
    }
    res.json(exam);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/submit", async (req, res) => {
  try {
    const { email, examId, answer } = req.body;
    const exam = await Exam.findById(examId);

    if (!exam) {
      return res.status(404).json({ success: false, message: "Exam not found" });
    }

    const score = answer === exam.correctAnswer ? 1 : 0;

    const user = await User.findOne({ email });
    const name = user ? user.name : "Unknown";

    await Result.create({ name, email, score, totalQuestions: 1 });
    res.json({ success: true, score });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/add-question", async (req, res) => {
  try {
    const { question, options, correctAnswer } = req.body;

    const exam = await Exam.create({
      title: "New Exam",
      duration: 30,
      question,
      options,
      correctAnswer
    });

    res.json({ success: true, exam });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get("/results", async (req, res) => {
  try {
    const results = await Result.find();
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
