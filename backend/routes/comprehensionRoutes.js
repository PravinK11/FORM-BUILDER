const express = require("express");
const Comprehension = require("../models/Comprehension");

const router = express.Router();


router.get("/", async (req, res) => {
  try {
    const questions = await Comprehension.find();
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


router.post("/", async (req, res) => {
  try {
    const newQuestion = new Comprehension(req.body);
    const savedQuestion = await newQuestion.save();
    res.status(201).json(savedQuestion);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const question = await Comprehension.findById(req.params.id);
    if (!question) return res.status(404).json({ message: "Not found" });
    res.json(question);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const updatedQuestion = await Comprehension.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedQuestion) return res.status(404).json({ message: "Not found" });
    res.json(updatedQuestion);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const deletedQuestion = await Comprehension.findByIdAndDelete(req.params.id);
    if (!deletedQuestion) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
