const express = require('express');
const ContactMessage = require('../models/ContactMessage');

const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'Name, email, subject, and message are required.' });
    }
    const saved = await ContactMessage.create({ name, email, subject, message });
    res.status(201).json({
      message: 'Thank you! Your message has been received.',
      id: saved._id,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
