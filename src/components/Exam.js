import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./Exam.css";

function Exam() {
  const navigate = useNavigate();
  const [time, setTime] = useState(0);
  const [answers, setAnswers] = useState({});
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const examId = localStorage.getItem("currentExamId");

  useEffect(() => {
    if (!examId) {
      setError("No exam selected. Please select an exam first.");
      setLoading(false);
      return;
    }
    fetchExam();
  }, [examId]);

  const fetchExam = async () => {
    try {
      const response = await fetch(`http://localhost:5001/api/exam/${examId}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server did not return JSON. Check if backend is running on port 5001");
      }

      const data = await response.json();

      if (data._id) {
        setExam(data);
        setTime(data.duration * 60);
        // Initialize answers object
        const initialAnswers = {};
        data.questions.forEach((_, index) => {
          initialAnswers[index] = "";
        });
        setAnswers(initialAnswers);
        setError("");
      } else {
        setError("Failed to load exam - invalid response");
      }
    } catch (err) {
      setError("Error fetching exam: " + err.message + ". Make sure the backend server is running on port 5001.");
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionIndex, answer) => {
    setAnswers({
      ...answers,
      [questionIndex]: answer
    });
  };

  const submitExam = useCallback(async () => {
    if (!exam || !examId) return;

    try {
      const email = localStorage.getItem("email");
      // Convert answers object to array in correct order
      const answersArray = Object.keys(answers)
        .sort((a, b) => parseInt(a) - parseInt(b))
        .map(key => answers[key]);

      const response = await fetch("http://localhost:5001/api/exam/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          examId,
          answers: answersArray
        }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("score", data.score);
        localStorage.setItem("totalQuestions", data.totalQuestions);
        localStorage.removeItem("currentExamId");
        navigate("/result");
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError("Failed to submit exam. Please try again.");
    }
  }, [answers, exam, examId, navigate]);

  useEffect(() => {
    if (time === 0 && exam) {
      submitExam();
    }
    const timer = setInterval(() => setTime(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [time, exam, submitExam]);

  const nextQuestion = () => {
    if (exam && currentQuestionIndex < exam.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  if (loading) {
    return <div className="exam-container"><p>Loading exam...</p></div>;
  }

  if (error) {
    return (
      <div className="exam-container">
        <p className="error-message">{error}</p>
        <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
      </div>
    );
  }

  if (!exam || !exam.questions || exam.questions.length === 0) {
    return (
      <div className="exam-container">
        <p>No questions found in this exam</p>
        <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
      </div>
    );
  }

  const currentQuestion = exam.questions[currentQuestionIndex];

  return (
    <div className="exam-container">

      <div className="exam-header">
        <h2>{exam.title}</h2>
        <div className="timer">Time Left: {time}s</div>
      </div>

      <div className="exam-content">

        <div className="question-card">
          <div className="question-counter">
            Question {currentQuestionIndex + 1} of {exam.questions.length}
          </div>
          <h3>Question {currentQuestionIndex + 1}</h3>
          <p>{currentQuestion.question}</p>

          {currentQuestion.options.map((option, index) => (
            <div key={index} className="option">
              <input
                type="radio"
                name={`question-${currentQuestionIndex}`}
                id={`option-${currentQuestionIndex}-${index}`}
                value={option}
                checked={answers[currentQuestionIndex] === option}
                onChange={() => handleAnswerChange(currentQuestionIndex, option)}
              />
              <label htmlFor={`option-${currentQuestionIndex}-${index}`}>{option}</label>
            </div>
          ))}

          <div className="navigation-buttons">
            <button
              className="nav-btn"
              onClick={prevQuestion}
              disabled={currentQuestionIndex === 0}
            >
              ← Previous
            </button>

            <button
              className="nav-btn"
              onClick={nextQuestion}
              disabled={currentQuestionIndex === exam.questions.length - 1}
            >
              Next →
            </button>

            {currentQuestionIndex === exam.questions.length - 1 && (
              <button className="submit-btn" onClick={submitExam}>
                Submit Exam
              </button>
            )}
          </div>

          
        </div>

        <div className="instructions">
          <h4>Exam Instructions</h4>
          <ul>
            <li>Do not refresh the page</li>
            <li>Only one attempt is allowed</li>
            <li>Exam auto-submits when time ends</li>
            <li>Ensure stable internet connection</li>
            <li>You can navigate between questions</li>
            <li>Dots show answered (filled) and unanswered questions</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default Exam;
