import { useState } from "react";
import "./CreateExam.css";

function CreateExam() {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const createExam = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!title || !duration || !question || !correctAnswer) {
      setError("Please fill all fields");
      return;
    }

    if (options.some(opt => !opt)) {
      setError("Please fill all options");
      return;
    }

    setLoading(true);

    try {
      console.log("Sending request to http://localhost:5001/api/exam/create");
      const response = await fetch("http://localhost:5001/api/exam/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          duration,
          question,
          options,
          correctAnswer
        })
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server did not return JSON. Check if backend is running on port 5000");
      }

      const data = await response.json();

      if (data.success || data.exam) {
        setSuccess("Exam Addded Successfully ✅");
        setTitle("");
        setDuration("");
        setQuestion("");
        setOptions(["", "", "", ""]);
        setCorrectAnswer("");
      } else {
        setError(data.message || "Failed to Add exam");
      }
    } catch (err) {
      console.error("Add exam error:", err);
      setError("Error connecting to server: " + err.message + ". Make sure the backend server is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-exam-container">
      <div className="create-exam-card">
        <h2> Add Question</h2>

        {success && <p className="success">{success}</p>}
        {error && <p className="error">{error}</p>}

        <form onSubmit={createExam}>
          <input
            type="text"
            placeholder="Exam Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
          />

          <input
            type="number"
            placeholder="Duration (minutes)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            disabled={loading}
          />

          <textarea
            placeholder="Enter Question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            disabled={loading}
          />

          <h4>Options</h4>
          {options.map((opt, index) => (
            <input
              key={index}
              type="text"
              placeholder={`Option ${index + 1}`}
              value={opt}
              onChange={(e) => handleOptionChange(index, e.target.value)}
              disabled={loading}
            />
          ))}

          <input
            type="text"
            placeholder="Correct Answer"
            value={correctAnswer}
            onChange={(e) => setCorrectAnswer(e.target.value)}
            disabled={loading}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Add question"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateExam;
