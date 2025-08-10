
import React, { useState } from "react";

function ComprehensionForm({ onAdd, onCancel }) {
  const [passage, setPassage] = useState("");
  const [questions, setQuestions] = useState([
    { questionText: "", options: ["", "", "", ""], correctAnswer: "" },
  ]);

  const handleQuestionTextChange = (index, value) => {
    const newQs = [...questions];
    newQs[index].questionText = value;
    setQuestions(newQs);
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const newQs = [...questions];
    newQs[qIndex].options[optIndex] = value;
    setQuestions(newQs);
  };

  const handleCorrectAnswerChange = (qIndex, value) => {
    const newQs = [...questions];
    newQs[qIndex].correctAnswer = value;
    setQuestions(newQs);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { questionText: "", options: ["", "", "", ""], correctAnswer: "" },
    ]);
  };

  const removeQuestion = (index) => {
    if (questions.length === 1) return;
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!passage.trim()) {
      alert("Passage is required");
      return;
    }

    for (const q of questions) {
      if (!q.questionText.trim()) {
        alert("Question text is required");
        return;
      }
      for (const opt of q.options) {
        if (!opt.trim()) {
          alert("All options are required");
          return;
        }
      }
      if (!q.correctAnswer.trim()) {
        alert("Correct answer is required");
        return;
      }
      if (!q.options.includes(q.correctAnswer)) {
        alert("Correct answer must match one of the options");
        return;
      }
    }

    onAdd({ passage, questions });
  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Add Comprehension Question</h2>
      <form onSubmit={handleSubmit}>
        <label className="block mb-4 font-medium">
          Passage
          <textarea
            className="w-full border rounded p-2 mt-1"
            rows="5"
            value={passage}
            onChange={(e) => setPassage(e.target.value)}
          />
        </label>

        {questions.map((q, i) => (
          <div key={i} className="mb-6 border p-4 rounded">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">Question #{i + 1}</h3>
              {questions.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeQuestion(i)}
                  className="text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              )}
            </div>

            <label className="block mb-2">
              Question Text
              <input
                type="text"
                className="w-full border rounded p-1 mt-1"
                value={q.questionText}
                onChange={(e) => handleQuestionTextChange(i, e.target.value)}
              />
            </label>

            <div className="mb-2">
              Options
              {q.options.map((opt, idx) => (
                <input
                  key={idx}
                  type="text"
                  className="w-full border rounded p-1 mt-1 mb-1"
                  placeholder={`Option ${idx + 1}`}
                  value={opt}
                  onChange={(e) => handleOptionChange(i, idx, e.target.value)}
                />
              ))}
            </div>

            <label>
              Correct Answer
              <input
                type="text"
                className="w-full border rounded p-1 mt-1"
                value={q.correctAnswer}
                onChange={(e) => handleCorrectAnswerChange(i, e.target.value)}
              />
            </label>
          </div>
        ))}

        <button
          type="button"
          onClick={addQuestion}
          className="mb-4 px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
        >
          + Add Another Question
        </button>

        <div className="flex justify-between">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Add Question
          </button>
        </div>
      </form>
    </div>
  );
}

export default ComprehensionForm;
