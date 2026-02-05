import { useState, useEffect } from "react";
import "./CreateExam.css";

function AddQuestion() {
  const [exams, setExams] = useState([]);
  const [selectedExamId, setSelectedExamId] = useState("");
  const [selectedExamTitle, setSelectedExamTitle] = useState("");
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchingExams, setFetchingExams] = useState(true);

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/exam/all");
      const data = await response.json();
      setExams(Array.isArray(data) ? data : []);
      setFetchingExams(false);
    } catch (err) {
      setError("Error fetching exams: " + err.message);
      setFetchingExams(false);
    }
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleExamSelect = (e) => {
    const examId = e.target.value;
    const exam = exams.find(ex => ex._id === examId);
    setSelectedExamId(examId);
    setSelectedExamTitle(exam ? exam.title : "");
    setError("");
    setSuccess("");
  };

  const addQuestion = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!selectedExamId) {
      setError("Please select an exam first");
      return;
    }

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
      const response = await fetch(`http://localhost:5001/api/exam/${selectedExamId}/add-question`, {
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
        setSuccess(`Question added to "${selectedExamTitle}" successfully! ✅`);
        setQuestion("");
        setOptions(["", "", "", ""]);
        setCorrectAnswer("");
        
        // Update exams list
        setExams(exams.map(ex => ex._id === selectedExamId ? data.exam : ex));
      } else {
        setError(data.message || "Failed to add question");
      }
    } catch (err) {
      setError("Error connecting to server: " + err.message + ". Make sure the backend server is running on port 5001.");
    } finally {
      setLoading(false);
    }
  };

  if (fetchingExams) {
    return (
      <div className="create-exam-container">
        <div className="create-exam-card">
          <p>Loading exams...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="create-exam-container">
      <div className="create-exam-card">
        <h2>Add Question to Exam</h2>

        {success && <p className="success">{success}</p>}
        {error && <p className="error">{error}</p>}

        {exams.length === 0 ? (
          <p className="error">No exams found. Please create an exam first.</p>
        ) : (
          <form onSubmit={addQuestion}>
            <div className="select-exam">
              <label htmlFor="exam-select">Select Exam:</label>
              <select
                id="exam-select"
                value={selectedExamId}
                onChange={handleExamSelect}
                disabled={loading}
              >
                <option value="">-- Choose an Exam --</option>
                {exams.map((exam) => (
                  <option key={exam._id} value={exam._id}>
                    {exam.title} ({exam.questions ? exam.questions.length : 0} questions)
                  </option>
                ))}
              </select>
            </div>

            {selectedExamId && (
              <>
                <div className="exam-info">
                  <p><strong>Selected Exam:</strong> {selectedExamTitle}</p>
                </div>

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
              </>
            )}
          </form>
        )}
      </div>
    </div>
  );
}

export default AddQuestion;
