const express = require('express');
const Quiz = require('../models/Quiz');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const filter = req.query.category ? { category: req.query.category } : {};
    const quizzes = await Quiz.find(filter).sort({ createdAt: 1 });
    res.json(quizzes);
  } catch (err) {
    next(err);
  }
});

router.post('/', auth, adminAuth, async (req, res, next) => {
  try {
    const { question, options, answerIndex, explanation, category } = req.body;
    if (!question || !Array.isArray(options) || options.length < 2 || answerIndex === undefined) {
      return res.status(400).json({ message: 'Question, options array, and answerIndex are required' });
    }
    const quiz = await Quiz.create({ question, options, answerIndex, explanation, category });
    res.status(201).json(quiz);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', auth, adminAuth, async (req, res, next) => {
  try {
    const deleted = await Quiz.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Quiz question not found' });
    res.json({ message: 'Quiz question deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
