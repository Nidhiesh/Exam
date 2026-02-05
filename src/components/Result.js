import { useNavigate } from "react-router-dom";
import "./Result.css";

function Result() {
  const score = Number(localStorage.getItem("score")) || 0;
  const totalQuestions = Number(localStorage.getItem("totalQuestions")) || 1;
  const navigate = useNavigate();

  const percentage = (score / totalQuestions) * 100;
  const passed = percentage >= 50;

  return (
    <div className="result-container">
      <div className="result-card">

        <h2>Exam Result</h2>

        <div className="score-details">
          <p className="score">
            Score: <strong>{score}</strong> / {totalQuestions}
          </p>
          <p className="percentage">
            Percentage: <strong>{percentage.toFixed(2)}%</strong>
          </p>
        </div>

        <div className="progress-bar">
          <div
            className={`progress ${passed ? "pass" : "fail"}`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        <p className="message">
          {passed ? "🎉 Congratulations! You Passed the Exam" : "❌ You Failed. Try Again"}
        </p>

        <button
          className="result-btn dashboard-btn"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>

      </div>
    </div>
  );
}

export default Result;
