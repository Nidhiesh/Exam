import { useState } from "react";
import "./CreateExam.css";

function CreateExam() {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [examId, setExamId] = useState(null);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [examCreated, setExamCreated] = useState(false);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const createExam = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!title || !duration) {
      setError("Please fill exam title and duration");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5001/api/exam/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          duration
        })
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server did not return JSON. Check if backend is running on port 5001");
      }

      const data = await response.json();

      if (data.success && data.exam) {
        setSuccess("Exam Created Successfully ✅");
        setExamId(data.exam._id);
        setExamCreated(true);
        setQuestions([]);
        setQuestion("");
        setOptions(["", "", "", ""]);
        setCorrectAnswer("");
      } else {
        setError(data.message || "Failed to create exam");
      }
    } catch (err) {
      setError("Error connecting to server: " + err.message + ". Make sure the backend server is running on port 5001.");
    } finally {
      setLoading(false);
    }
  };

  const addQuestion = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!question || !correctAnswer) {
      setError("Please fill all question fields");
      return;
    }

    if (options.some(opt => !opt)) {
      setError("Please fill all options");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`http://localhost:5001/api/exam/${examId}/add-question`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question,
          options,
          correctAnswer
        })
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server did not return JSON");
      }

      const data = await response.json();

      if (data.success && data.exam) {
        setSuccess("Question Added Successfully ✅");
        setQuestions(data.exam.questions || []);
        setQuestion("");
        setOptions(["", "", "", ""]);
        setCorrectAnswer("");
      } else {
        setError(data.message || "Failed to add question");
      }
    } catch (err) {
      setError("Error connecting to server: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const finishExam = () => {
    if (questions.length === 0) {
      setError("Please add at least one question");
      return;
    }
    setSuccess(`Exam "${title}" created successfully with ${questions.length} question(s)! ✅`);
    setExamCreated(false);
    setExamId(null);
    setTitle("");
    setDuration("");
    setQuestions([]);
    setQuestion("");
    setOptions(["", "", "", ""]);
    setCorrectAnswer("");
  };

  return (
    <div className="create-exam-container">
      <div className="create-exam-card">
        <h2>{examCreated ? "Add Questions to Exam" : "Create New Exam"}</h2>

        {success && <p className="success">{success}</p>}
        {error && <p className="error">{error}</p>}

        {!examCreated ? (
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

            <button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create Exam"}
            </button>
          </form>
        ) : (
          <>
            <div className="exam-info">
              <p><strong>Exam:</strong> {title}</p>
              <p><strong>Duration:</strong> {duration} minutes</p>
              <p><strong>Questions Added:</strong> {questions.length}</p>
            </div>

            <form onSubmit={addQuestion}>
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
                {loading ? "Adding..." : "Add Question"}
              </button>
            </form>

            {questions.length > 0 && (
              <div className="questions-list">
                <h4>Questions Added:</h4>
                {questions.map((q, index) => (
                  <div key={index} className="question-item">
                    <p><strong>Q{index + 1}:</strong> {q.question}</p>
                    <p><strong>Options:</strong> {q.options.join(", ")}</p>
                    <p><strong>Correct Answer:</strong> {q.correctAnswer}</p>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={finishExam}
              className="finish-btn"
              disabled={loading}
            >
              Finish Creating Exam
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default CreateExam;
