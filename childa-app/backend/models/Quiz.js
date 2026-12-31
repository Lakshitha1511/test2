const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    options: { type: [String], required: true },
    answerIndex: { type: Number, required: true, min: 0, max: 3 },
    explanation: { type: String, trim: true, default: '' },
    category: { type: String, trim: true, default: 'Child Rights' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Quiz', quizSchema);
