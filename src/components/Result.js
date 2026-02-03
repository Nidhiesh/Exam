import { useNavigate } from "react-router-dom";
import "./Result.css";

function Result() {
  const score = Number(localStorage.getItem("score"));
  const navigate = useNavigate();

  const total = 1;
  const percentage = (score / total) * 100;
  const passed = percentage >= 50;

  return (
    <div className="result-container">
      <div className="result-card">

        <h2>Exam Result</h2>

        <p className="score">
          Score: <strong>{score}</strong> / {total}
        </p>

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
