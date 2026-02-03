import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminStudents.css";

function AdminStudents() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all"); // all, student, teacher

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch("http://localhost:5001/api/auth/users");
      const data = await response.json();

      if (data.success) {
        setUsers(data.users);
      } else {
        setError("Failed to load users");
      }
    } catch (err) {
      setError("Failed to connect to server");
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter((user) => {
    if (filter === "all") return true;
    return user.role === filter;
  });

  const goBack = () => {
    navigate("/admin-dashboard");
  };

  return (
    <div className="admin-students-container">
      {/* Header */}
      <div className="admin-students-header">
        <div className="header-left">
          <button className="back-btn" onClick={goBack}>
            ← Back
          </button>
          <h2>Manage Users</h2>
        </div>
        <button className="refresh-btn" onClick={fetchUsers}>
          🔄 Refresh
        </button>
      </div>

      {/* Filter Buttons */}
      <div className="filter-container">
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All Users ({users.length})
        </button>
        <button
          className={`filter-btn ${filter === "student" ? "active" : ""}`}
          onClick={() => setFilter("student")}
        >
          Students ({users.filter((u) => u.role === "student").length})
        </button>
        <button
          className={`filter-btn ${filter === "teacher" ? "active" : ""}`}
          onClick={() => setFilter("teacher")}
        >
          Teachers ({users.filter((u) => u.role === "teacher").length})
        </button>
      </div>

      {/* Content */}
      <div className="content-area">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading users...</p>
          </div>
        ) : error ? (
          <div className="error-container">
            <p className="error-message">❌ {error}</p>
            <button className="retry-btn" onClick={fetchUsers}>
              Try Again
            </button>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="empty-container">
            <p>No users found</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>User ID</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user, index) => (
                  <tr key={user._id}>
                    <td>{index + 1}</td>
                    <td>
                      <div className="user-name">
                        <span className="avatar">
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                        {user.name}
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge ${user.role}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="user-id">{user._id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Footer Stats */}
      {!loading && !error && (
        <div className="footer-stats">
          <p>
            Showing {filteredUsers.length} of {users.length} total users
          </p>
        </div>
      )}
    </div>
  );
}

export default AdminStudents;
