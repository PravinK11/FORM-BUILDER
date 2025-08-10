const mongoose = require("mongoose");

const comprehensionSchema = new mongoose.Schema({
  passage: { type: String, required: true },
  image: { type: String }, 
  questions: [
    {
      questionText: { type: String, required: true },
      options: [{ type: String, required: true }],
      correctAnswer: { type: String, required: true }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Comprehension", comprehensionSchema);
