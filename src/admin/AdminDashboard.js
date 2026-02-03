import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="admin-container">

      {/* Header */}
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      {/* Cards */}
      <div className="card-container">

        <div className="admin-card">
          <h3>Create Exam</h3>
          <p>Create new online exams for students</p>
          <button onClick={() => navigate("/create-exam")}>Create</button>
        </div>

        <div className="admin-card">
          <h3>Add Questions</h3>
          <p>Add MCQ questions to existing exams</p>
          <button onClick={() => navigate("/add-question")}>Add</button>
        </div>

        <div className="admin-card">
          <h3>View Results</h3>
          <p>Check student performance and scores</p>
          <button onClick={() => navigate("/admin-results")}>View</button>
        </div>

        <div className="admin-card">
          <h3>Manage Students</h3>
          <p>View and manage registered students</p>
          <button onClick={() => navigate("/admin-Manage")}>Manage</button>
        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;
