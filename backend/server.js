const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/quiz_app");

// Schema
const QuestionSchema = new mongoose.Schema({
  question: String,
  options: [String],
  answer: Number
});

const Question = mongoose.model("Question", QuestionSchema);

// Add question
app.post("/add", async (req, res) => {
  const q = new Question(req.body);
  await q.save();
  res.json(q);
});

// Get questions
app.get("/questions", async (req, res) => {
  const qs = await Question.find();
  res.json(qs);
});

// Submit quiz
app.post("/submit", async (req, res) => {
  const userAnswers = req.body.answers;
  const questions = await Question.find();
  let score = 0;

  questions.forEach((q, i) => {
    if (q.answer === userAnswers[i]) score++;
  });

  res.json({ score, total: questions.length });
});

app.listen(5000, () => console.log("Quiz backend running on 5000"));
