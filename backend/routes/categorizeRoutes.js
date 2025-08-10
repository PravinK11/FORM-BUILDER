const express = require("express");
const Categorize = require("../models/Categorize");

const router = express.Router();


router.get("/", async (req, res) => {
  try {
    const questions = await Categorize.find();
    res.status(200).json(questions);
  } catch (err) {
    console.error("Error fetching categorize questions:", err);
    res.status(500).json({ message: "Server error" });
  }
});


router.post("/", async (req, res) => {
  try {
    const newQuestion = new Categorize(req.body);
    const savedQuestion = await newQuestion.save();
    res.status(201).json(savedQuestion);
  } catch (err) {
    console.error("Error creating categorize question:", err);
    res.status(400).json({ message: err.message });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const question = await Categorize.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }
    res.status(200).json(question);
  } catch (err) {
    console.error("Error fetching question by ID:", err);
    res.status(500).json({ message: "Server error" });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const updatedQuestion = await Categorize.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedQuestion) {
      return res.status(404).json({ message: "Question not found" });
    }
    res.status(200).json(updatedQuestion);
  } catch (err) {
    console.error("Error updating question:", err);
    res.status(400).json({ message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedQuestion = await Categorize.findByIdAndDelete(req.params.id);
    if (!deletedQuestion) {
      return res.status(404).json({ message: "Question not found" });
    }
    res.status(200).json({ message: "Question deleted successfully" });
  } catch (err) {
    console.error("Error deleting question:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
