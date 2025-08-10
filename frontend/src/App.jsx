
import React, { useState, useEffect } from "react";
import CategorizeForm from "./components/CategorizeForm";
import ClozeForm from "./components/ClozeForm";
import ComprehensionForm from "./components/ComprehensionForm";
import Preview from "./components/Preview";
import {
  fetchCategorizeQuestions,
  fetchClozeQuestions,
  fetchComprehensionQuestions,
  addCategorizeQuestion,
  addClozeQuestion,
  addComprehensionQuestion,
} from "./apiUtils";

function App() {
  const [questions, setQuestions] = useState([]);
  const [showTypeSelector, setShowTypeSelector] = useState(false);
  const [selectedType, setSelectedType] = useState(null);
  const [loading, setLoading] = useState(true);
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    loadAllQuestions();
  }, []);

  const loadAllQuestions = async () => {
    setLoading(true);
    try {
      const [catRes, clozeRes, compRes] = await Promise.all([
        fetchCategorizeQuestions(),
        fetchClozeQuestions(),
        fetchComprehensionQuestions(),
      ]);
      const allQs = [
        ...catRes.data.map((q) => ({ ...q, type: "categorize" })),
        ...clozeRes.data.map((q) => ({ ...q, type: "cloze" })),
        ...compRes.data.map((q) => ({ ...q, type: "comprehension" })),
      ];
      setQuestions(allQs);
    } catch (error) {
      console.error("Error loading questions:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddQuestion = async (data) => {
    try {
      let res;
      if (selectedType === "categorize") res = await addCategorizeQuestion(data);
      else if (selectedType === "cloze") res = await addClozeQuestion(data);
      else if (selectedType === "comprehension") res = await addComprehensionQuestion(data);

      setQuestions((prev) => [...prev, { ...res.data, type: selectedType }]);
      setSelectedType(null);
    } catch (error) {
      alert("Error saving question: " + error.message);
    }
  };

  const closeForm = () => setSelectedType(null);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold">Custom Form Builder</h1>
      </header>

      <main className="max-w-4xl mx-auto">
        {/* Toggle preview mode button */}
        <div className="flex justify-end mb-4 space-x-2">
          {!previewMode && (
            <button
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              onClick={() => setPreviewMode(true)}
            >
              Preview All Questions
            </button>
          )}
          {previewMode && (
            <button
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              onClick={() => setPreviewMode(false)}
            >
              Back to Editor
            </button>
          )}
        </div>

        {previewMode ? (
          <Preview questions={questions} />
        ) : (
          <>
            <div className="border rounded p-4 min-h-[200px] bg-white mb-4">
              {loading ? (
                <p className="text-center text-gray-500 mt-20">Loading questions...</p>
              ) : questions.length === 0 ? (
                <p className="text-center text-gray-500 mt-20">No questions added yet.</p>
              ) : (
                questions.map((q, i) => (
                  <div key={q._id || i} className="mb-3 p-3 border rounded bg-gray-50">
                    <strong>{q.type.toUpperCase()}</strong>: {q.questionText || q.passage || "Question"}
                  </div>
                ))
              )}
            </div>

            {!selectedType && (
              <div className="text-center">
                <button
                  className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                  onClick={() => setShowTypeSelector(true)}
                >
                  + Add Question
                </button>
              </div>
            )}

            {showTypeSelector && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <div className="bg-white rounded p-6 max-w-sm w-full">
                  <h2 className="text-xl font-semibold mb-4">Select Question Type</h2>
                  <button
                    className="w-full py-2 mb-2 border rounded hover:bg-gray-100"
                    onClick={() => {
                      setSelectedType("categorize");
                      setShowTypeSelector(false);
                    }}
                  >
                    Categorize
                  </button>
                  <button
                    className="w-full py-2 mb-2 border rounded hover:bg-gray-100"
                    onClick={() => {
                      setSelectedType("cloze");
                      setShowTypeSelector(false);
                    }}
                  >
                    Cloze
                  </button>
                  <button
                    className="w-full py-2 mb-2 border rounded hover:bg-gray-100"
                    onClick={() => {
                      setSelectedType("comprehension");
                      setShowTypeSelector(false);
                    }}
                  >
                    Comprehension
                  </button>
                  <button
                    className="mt-4 w-full py-2 bg-red-500 text-white rounded hover:bg-red-600"
                    onClick={() => setShowTypeSelector(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {selectedType === "categorize" && (
              <CategorizeForm onAdd={handleAddQuestion} onCancel={closeForm} />
            )}
            {selectedType === "cloze" && (
              <ClozeForm onAdd={handleAddQuestion} onCancel={closeForm} />
            )}
            {selectedType === "comprehension" && (
              <ComprehensionForm onAdd={handleAddQuestion} onCancel={closeForm} />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
