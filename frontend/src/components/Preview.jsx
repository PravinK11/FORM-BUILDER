import React, { useState } from "react";

function CategorizePreview({ question }) {
  const shuffleArray = (array) => {
    let arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  const combinedItems = question.categories.reduce(
    (acc, cat) => [...acc, ...cat.items],
    []
  );

  const [shuffledItems] = useState(() => shuffleArray(combinedItems));

  return (
    <div className="mb-6 p-4 border rounded bg-gray-50">
      <h3 className="font-bold mb-2">{question.questionText}</h3>
      <div className="mb-3">
        <strong>Categories:</strong>{" "}
        {question.categories.map((cat, idx) => (
          <span key={idx} className="inline-block mr-3 px-2 py-1 bg-blue-100 rounded">
            {cat.name}
          </span>
        ))}
      </div>
      <p className="mb-2 font-semibold">Mixed Items (Reorderable):</p>
      <ul className="list-disc list-inside">
        {shuffledItems.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function ComprehensionQuestion({ question }) {
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);

  return (
    <li className="mb-4">
      <p className="mb-2">{question.questionText || "No question text"}</p>
      {question.options && question.options.length > 0 ? (
        <ul className="list-disc list-inside ml-4">
          {question.options.map((opt, idx) => (
            <li
              key={idx}
              onClick={() => setSelectedOptionIndex(idx)}
              className={`cursor-pointer p-1 rounded ${
                selectedOptionIndex === idx ? "bg-blue-300 font-semibold" : ""
              }`}
            >
              {opt}
            </li>
          ))}
        </ul>
      ) : (
        <p>No options</p>
      )}
    </li>
  );
}

function Preview({ questions }) {
  if (!questions || questions.length === 0) {
    return <p className="text-center text-gray-500 mt-10">No questions to preview.</p>;
  }

  return (
    <div className="bg-white p-6 rounded shadow max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6 text-center">Preview All Questions</h2>

      {questions.map((q, index) => {
        switch (q.type) {
          case "categorize":
            return <CategorizePreview key={q._id || index} question={q} />;

          case "cloze":
            return (
              <div key={q._id || index} className="mb-8 border p-4 rounded">
                <h3 className="font-semibold mb-2">Cloze Question:</h3>
                <p>{q.questionText || "No question text"}</p>
              </div>
            );

          case "comprehension":
            return (
              <div key={q._id || index} className="mb-8 border p-4 rounded">
                <h3 className="font-semibold mb-2">Comprehension Passage:</h3>
                <p className="mb-4">{q.passage || "No passage"}</p>
                {q.questions && q.questions.length > 0 ? (
                  <ol className="list-decimal list-inside ml-5">
                    {q.questions.map((question, i) => (
                      <ComprehensionQuestion key={i} question={question} />
                    ))}
                  </ol>
                ) : (
                  <p>No questions</p>
                )}
              </div>
            );

          default:
            return (
              <div key={q._id || index} className="mb-8 border p-4 rounded">
                <p>Unknown question type: {q.type}</p>
              </div>
            );
        }
      })}
    </div>
  );
}

export default Preview;
