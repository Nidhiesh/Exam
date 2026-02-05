const express = require("express");
const Result = require("../models/Result");
const Exam = require("../models/Exam");
const User = require("../models/User");
const router = express.Router();

// Create exam with initial question
router.post("/create", async (req, res) => {
  try {
    const { title, duration, question, options, correctAnswer } = req.body;

    console.log("📚 Create Exam Request:");
    console.log("  Title:", title);
    console.log("  Duration:", duration);
    console.log("  Has question:", !!question);

    if (!title || !duration) {
      return res.status(400).json({ success: false, message: "Title and duration are required" });
    }

    let examData = {
      title,
      duration,
      questions: []
    };

    // If question is provided, add it to the questions array
    if (question && options && correctAnswer) {
      examData.questions.push({
        question,
        options,
        correctAnswer
      });
    }

    const exam = await Exam.create(examData);
    console.log("✅ Exam created:", exam._id);

    res.json({ success: true, exam });
  } catch (error) {
    console.error("❌ Error creating exam:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Add question to existing exam
router.post("/:examId/add-question", async (req, res) => {
  try {
    const { examId } = req.params;
    const { question, options, correctAnswer } = req.body;

    console.log("📝 Add Question Request:");
    console.log("  Exam ID:", examId);
    console.log("  Question:", question);
    console.log("  Options:", options);
    console.log("  Correct Answer:", correctAnswer);

    if (!question || !options || !correctAnswer) {
      console.log("❌ Missing fields");
      return res.status(400).json({ success: false, message: "Question, options, and correct answer are required" });
    }

    const exam = await Exam.findById(examId);
    console.log("Found exam:", exam ? exam.title : "Not found");
    
    if (!exam) {
      return res.status(404).json({ success: false, message: "Exam not found" });
    }

    exam.questions.push({
      question,
      options,
      correctAnswer
    });

    await exam.save();
    console.log("✅ Question saved. Total questions:", exam.questions.length);

    res.json({ success: true, exam });
  } catch (error) {
    console.error("❌ Error adding question:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all exams
router.get("/all", async (req, res) => {
  try {
    const exams = await Exam.find();
    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get exam by ID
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

// Submit exam answers
router.post("/submit", async (req, res) => {
  try {
    const { email, examId, answers } = req.body;
    const exam = await Exam.findById(examId);

    if (!exam) {
      return res.status(404).json({ success: false, message: "Exam not found" });
    }

    let score = 0;
    const totalQuestions = exam.questions.length;

    // Check each answer
    if (Array.isArray(answers)) {
      answers.forEach((answer, index) => {
        if (exam.questions[index] && answer === exam.questions[index].correctAnswer) {
          score++;
        }
      });
    }

    const user = await User.findOne({ email });
    const name = user ? user.name : "Unknown";

    await Result.create({ name, email, score, totalQuestions });
    res.json({ success: true, score, totalQuestions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get results
router.get("/results", async (req, res) => {
  try {
    const results = await Result.find();
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
