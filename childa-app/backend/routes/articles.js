const express = require('express');
const Resource = require('../models/Resource');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.type) filter.type = req.query.type;
    if (req.query.category) filter.category = req.query.category;
    const articles = await Resource.find(filter).sort({ createdAt: -1 });
    res.json(articles);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const article = await Resource.findById(req.params.id);
    if (!article) return res.status(404).json({ message: 'Article not found' });
    res.json(article);
  } catch (err) {
    next(err);
  }
});

router.post('/', auth, adminAuth, async (req, res, next) => {
  try {
    const { title, type, category, description, url } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }
    const article = await Resource.create({
      title,
      type: type || 'Article',
      category: category || 'Child Rights',
      description,
      url: url || '',
      createdBy: req.user.id,
    });
    res.status(201).json(article);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', auth, adminAuth, async (req, res, next) => {
  try {
    const deleted = await Resource.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Article not found' });
    res.json({ message: 'Article deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
