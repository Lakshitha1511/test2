const express = require('express');
const ContactMessage = require('../models/ContactMessage');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

router.get('/', auth, adminAuth, async (_req, res, next) => {
  try {
    const items = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'Name, email, subject, and message are required.' });
    }
    const saved = await ContactMessage.create({ name, email, subject, message });
    res.status(201).json({ message: 'Feedback submitted successfully.', data: saved });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
