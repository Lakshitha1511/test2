const express = require('express');
const Bookmark = require('../models/Bookmark');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

router.get('/', async (req, res, next) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(bookmarks);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { itemId, title, category, description, url } = req.body;
    if (!itemId || !title) {
      return res.status(400).json({ message: 'itemId and title are required' });
    }
    const existing = await Bookmark.findOne({ user: req.user.id, itemId });
    if (existing) return res.json(existing);

    const bookmark = await Bookmark.create({
      user: req.user.id,
      itemId,
      title,
      category: category || 'Article',
      description: description || '',
      url: url || '/',
    });
    res.status(201).json(bookmark);
  } catch (err) {
    next(err);
  }
});

router.delete('/:itemId', async (req, res, next) => {
  try {
    await Bookmark.findOneAndDelete({ user: req.user.id, itemId: req.params.itemId });
    res.json({ message: 'Bookmark removed' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
