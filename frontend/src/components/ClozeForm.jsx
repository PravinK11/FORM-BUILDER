
import React, { useState } from "react";

function ClozeForm({ onAdd, onCancel }) {
  const [questionText, setQuestionText] = useState("");
  const [blanks, setBlanks] = useState([{ index: 1, correctAnswer: "" }]);

  const handleBlankChange = (index, value) => {
    const newBlanks = [...blanks];
    newBlanks[index].correctAnswer = value;
    setBlanks(newBlanks);
  };

  const addBlank = () => {
    setBlanks([...blanks, { index: blanks.length + 1, correctAnswer: "" }]);
  };

  const removeBlank = (index) => {
    if (blanks.length === 1) return;
    const newBlanks = blanks.filter((_, i) => i !== index).map((b, i) => ({ ...b, index: i + 1 }));
    setBlanks(newBlanks);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!questionText.trim()) {
      alert("Question text is required");
      return;
    }

    for (const blank of blanks) {
      if (!blank.correctAnswer.trim()) {
        alert("All blank answers are required");
        return;
      }
    }

    onAdd({ questionText, blanks });
  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Add Cloze Question</h2>
      <form onSubmit={handleSubmit}>
        <label className="block mb-4 font-medium">
          Question Text
          <textarea
            className="w-full border rounded p-2 mt-1"
            rows="3"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
          />
        </label>

        <div className="mb-4">
          <h3 className="font-semibold mb-2">Blanks & Correct Answers</h3>
          {blanks.map((blank, i) => (
            <div key={i} className="flex items-center mb-2">
              <span className="mr-2">Blank #{blank.index}:</span>
              <input
                type="text"
                placeholder="Correct Answer"
                value={blank.correctAnswer}
                onChange={(e) => handleBlankChange(i, e.target.value)}
                className="border rounded p-1 flex-grow"
              />
              {blanks.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeBlank(i)}
                  className="ml-2 text-red-600 hover:text-red-800"
                >
                  X
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addBlank}
            className="mt-1 text-blue-600 hover:underline"
          >
            + Add Blank
          </button>
        </div>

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

export default ClozeForm;
