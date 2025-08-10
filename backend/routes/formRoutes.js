const express = require("express");
const Form = require("../models/Form");
const Categorize = require("../models/Categorize");
const Cloze = require("../models/Cloze");
const Comprehension = require("../models/Comprehension");

const router = express.Router();


router.post("/", async (req, res) => {
  try {
    const { title, headerImage, questions } = req.body;
    const form = new Form({ title, headerImage, questions });
    const savedForm = await form.save();
    res.status(201).json(savedForm);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) return res.status(404).json({ message: "Form not found" });

    
    const populatedQuestions = await Promise.all(
      form.questions.map(async (q) => {
        let questionData = null;
        if (q.questionType === "Categorize") {
          questionData = await Categorize.findById(q.questionId);
        } else if (q.questionType === "Cloze") {
          questionData = await Cloze.findById(q.questionId);
        } else if (q.questionType === "Comprehension") {
          questionData = await Comprehension.findById(q.questionId);
        }
        return {
          ...q.toObject(),
          questionData,
        };
      })
    );

    res.json({ ...form.toObject(), questions: populatedQuestions });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});



module.exports = router;
