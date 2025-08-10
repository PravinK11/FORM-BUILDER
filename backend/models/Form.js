const mongoose = require("mongoose");

const formSchema = new mongoose.Schema({
  title: { type: String, required: true },
  headerImage: { type: String }, 
  questions: [
    {
      questionId: { type: mongoose.Schema.Types.ObjectId, required: true },
      questionType: { 
        type: String, 
        required: true, 
        enum: ["Categorize", "Cloze", "Comprehension"] 
      }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Form", formSchema);
