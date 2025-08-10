
import React, { useState } from "react";

function CategorizeForm({ onAdd, onCancel }) {
  const [questionText, setQuestionText] = useState("");
  const [categories, setCategories] = useState([
    { name: "", items: [""] },
  ]);

  const handleCategoryNameChange = (index, value) => {
    const newCats = [...categories];
    newCats[index].name = value;
    setCategories(newCats);
  };

  const handleItemChange = (catIndex, itemIndex, value) => {
    const newCats = [...categories];
    newCats[catIndex].items[itemIndex] = value;
    setCategories(newCats);
  };

  const addCategory = () => {
    setCategories([...categories, { name: "", items: [""] }]);
  };

  const addItem = (catIndex) => {
    const newCats = [...categories];
    newCats[catIndex].items.push("");
    setCategories(newCats);
  };

  const removeCategory = (index) => {
    const newCats = categories.filter((_, i) => i !== index);
    setCategories(newCats);
  };

  const removeItem = (catIndex, itemIndex) => {
    const newCats = [...categories];
    newCats[catIndex].items = newCats[catIndex].items.filter(
      (_, i) => i !== itemIndex
    );
    setCategories(newCats);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validation
    if (!questionText.trim()) {
      alert("Question text is required");
      return;
    }
    for (const cat of categories) {
      if (!cat.name.trim()) {
        alert("Category name is required");
        return;
      }
      for (const item of cat.items) {
        if (!item.trim()) {
          alert("Category item is required");
          return;
        }
      }
    }

    onAdd({ questionText, categories });
  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Add Categorize Question</h2>
      <form onSubmit={handleSubmit}>
        <label className="block mb-2 font-medium">
          Question Text
          <textarea
            className="w-full border rounded p-2 mt-1"
            rows="3"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
          />
        </label>

        <div className="mb-4">
          <h3 className="font-semibold mb-2">Categories & Items</h3>
          {categories.map((cat, catIndex) => (
            <div key={catIndex} className="border p-3 rounded mb-3">
              <div className="flex justify-between items-center mb-2">
                <input
                  type="text"
                  placeholder="Category Name"
                  value={cat.name}
                  onChange={(e) => handleCategoryNameChange(catIndex, e.target.value)}
                  className="border rounded p-1 w-1/2"
                />
                {categories.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeCategory(catIndex)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Remove Category
                  </button>
                )}
              </div>

              <div className="pl-4">
                {cat.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center mb-1">
                    <input
                      type="text"
                      placeholder="Item"
                      value={item}
                      onChange={(e) =>
                        handleItemChange(catIndex, itemIndex, e.target.value)
                      }
                      className="border rounded p-1 flex-grow"
                    />
                    {cat.items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(catIndex, itemIndex)}
                        className="ml-2 text-red-600 hover:text-red-800"
                      >
                        X
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addItem(catIndex)}
                  className="mt-1 text-blue-600 hover:underline"
                >
                  + Add Item
                </button>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addCategory}
            className="mt-2 px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
          >
            + Add Category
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

export default CategorizeForm;
