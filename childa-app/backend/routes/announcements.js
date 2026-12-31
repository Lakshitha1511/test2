const express = require('express');
const Announcement = require('../models/Announcement');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

router.get('/', async (_req, res, next) => {
  try {
    const items = await Announcement.find().sort({ createdAt: -1 }).limit(20);
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post('/', auth, adminAuth, async (req, res, next) => {
  try {
    const { title, message, priority } = req.body;
    if (!title || !message) {
      return res.status(400).json({ message: 'Title and message are required.' });
    }
    const item = await Announcement.create({
      title,
      message,
      priority: priority || 'info',
      createdBy: req.user.id,
    });
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', auth, adminAuth, async (req, res, next) => {
  try {
    const deleted = await Announcement.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Announcement not found' });
    res.json({ message: 'Announcement deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
