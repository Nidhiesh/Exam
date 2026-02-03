import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./Exam.css";

function Exam() {
  const navigate = useNavigate();
  const [time, setTime] = useState(0);
  const [answer, setAnswer] = useState("");
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  const submitExam = useCallback(async () => {
    if (!exam || !examId) return;

    try {
      const email = localStorage.getItem("email");
      const response = await fetch("http://localhost:5001/api/exam/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          examId,
          answer
        }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("score", data.score);
        localStorage.removeItem("currentExamId");
        navigate("/result");
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError("Failed to submit exam. Please try again.");
    }
  }, [answer, exam, examId, navigate]);

  useEffect(() => {
    if (time === 0 && exam) {
      submitExam();
    }
    const timer = setInterval(() => setTime(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [time, exam, submitExam]);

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

  if (!exam) {
    return (
      <div className="exam-container">
        <p>Exam not found</p>
        <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
      </div>
    );
  }

  return (
    <div className="exam-container">

      <div className="exam-header">
        <h2>{exam.title}</h2>
        <div className="timer">Time Left: {time}s</div>
      </div>

      <div className="exam-content">

        <div className="question-card">
          <h3>Question 1</h3>
          <p>{exam.question}</p>

          {exam.options.map((option, index) => (
            <div key={index} className="option">
              <input
                type="radio"
                name="question"
                id={`option-${index}`}
                value={option}
                checked={answer === option}
                onChange={() => setAnswer(option)}
              />
              <label htmlFor={`option-${index}`}>{option}</label>
            </div>
          ))}

          <button className="submit-btn" onClick={submitExam}>
            Submit Exam
          </button>
        </div>

        <div className="instructions">
          <h4>Exam Instructions</h4>
          <ul>
            <li>Do not refresh the page</li>
            <li>Only one attempt is allowed</li>
            <li>Exam auto-submits when time ends</li>
            <li>Ensure stable internet connection</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default Exam;
