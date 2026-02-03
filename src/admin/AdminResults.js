import { useEffect, useState } from "react";
import "./AdminResults.css";

function AdminResults() {
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5001/api/results/all-results")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setResults(data.results);
          setError("");
        } else {
          setError(data.message || data.error || "Failed to load results");
        }
      })
      .catch((err) => setError("Server error: " + err.message));
  }, []);

  return (
    <div className="results-container">
      <h2>Student Exam Results</h2>

      {error && <p className="error">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Student Name</th>
            <th>Email</th>
            <th>Score</th>
            <th>Total</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {results.map((r, index) => (
            <tr key={r._id}>
              <td>{index + 1}</td>
              <td>{r.name}</td>
              <td>{r.email}</td>
              <td>{r.score}</td>
              <td>{r.totalQuestions}</td>
              <td>{new Date(r.date).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminResults;
