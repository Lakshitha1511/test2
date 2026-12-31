const express = require('express');
const User = require('../models/User');
const Resource = require('../models/Resource');
const ContactMessage = require('../models/ContactMessage');
const Bookmark = require('../models/Bookmark');
const Child = require('../models/Child');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();
router.use(auth, adminAuth);

router.get('/stats', async (_req, res, next) => {
  try {
    const [usersCount, resourcesCount, feedbackCount, bookmarksCount, childrenCount] =
      await Promise.all([
        User.countDocuments(),
        Resource.countDocuments(),
        ContactMessage.countDocuments(),
        Bookmark.countDocuments(),
        Child.countDocuments(),
      ]);
    res.json({ usersCount, resourcesCount, feedbackCount, bookmarksCount, childrenCount });
  } catch (err) {
    next(err);
  }
});

router.get('/users', async (_req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    next(err);
  }
});

router.patch('/users/:id/role', async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['parent', 'caregiver', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    next(err);
  }
});

router.delete('/users/:id', async (req, res, next) => {
  try {
    if (req.params.id === req.user.id) {
      return res.status(400).json({ message: 'Cannot delete your own admin account' });
    }
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    next(err);
  }
});

router.get('/resources', async (_req, res, next) => {
  try {
    const items = await Resource.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post('/resources', async (req, res, next) => {
  try {
    const { title, type, category, description, url } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }
    const item = await Resource.create({
      title,
      type: type || 'Article',
      category: category || 'Child Rights',
      description,
      url: url || '',
      createdBy: req.user.id,
    });
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

router.delete('/resources/:id', async (req, res, next) => {
  try {
    const deleted = await Resource.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Resource not found' });
    res.json({ message: 'Resource deleted' });
  } catch (err) {
    next(err);
  }
});

router.get('/feedback', async (_req, res, next) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
