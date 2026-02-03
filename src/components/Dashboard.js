import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/exam/all");

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server did not return JSON. Check if backend is running on port 5000");
      }

      const data = await response.json();
      setExams(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError("Failed to fetch exams: " + err.message + ". Make sure the backend server is running on port 5000.");
      setExams([]);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const handleStartExam = (examId) => {
    localStorage.setItem("currentExamId", examId);
    navigate("/exam");
  };

  return (
    <div className="dashboard-container">

      {/* Header */}
      <div className="dashboard-header">
        <h2>Student Dashboard</h2>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      {/* Welcome Card */}
      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Welcome</h3>
          <p>
            Welcome to the Secure Online Examination Platform.
            Please read the exam instructions carefully before starting.
          </p>
        </div>

        {/* Exam Instructions */}
        <div className="dashboard-card">
          <h3>Exam Instructions</h3>
          <ul>
            <li>Do not refresh the page</li>
            <li>Each student can attempt only once</li>
            <li>Exam will auto-submit when time ends</li>
            <li>Do not open new tabs</li>
          </ul>
        </div>
      </div>

      {/* Available Exams */}
      <div className="exams-section">
        <h3>Available Exams</h3>
        {error && <p className="error-message">{error}</p>}
        {loading ? (
          <p>Loading exams...</p>
        ) : exams.length === 0 ? (
          <p className="no-exams">No exams available yet. Please check back later.</p>
        ) : (
          <div className="exams-grid">
            {exams.map((exam) => (
              <div key={exam._id} className="dashboard-card exam-card">
                <h3>{exam.title}</h3>
                <p><strong>Duration:</strong> {exam.duration} minutes</p>
                <p><strong>Question:</strong> {exam.question.substring(0, 50)}...</p>
                <button
                  className="start-btn"
                  onClick={() => handleStartExam(exam._id)}
                >
                  Start Exam
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
