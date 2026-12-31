const express = require('express');
const ActivityLog = require('../models/ActivityLog');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

router.get('/', async (req, res, next) => {
  try {
    const filter = { parent: req.user.id };
    if (req.query.childId) filter.child = req.query.childId;
    if (req.query.category) filter.category = req.query.category;
    const logs = await ActivityLog.find(filter)
      .populate('child', 'name')
      .sort({ date: -1 });
    res.json(logs);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { child, category, title, description, date, durationMinutes } = req.body;
    if (!child || !title) {
      return res.status(400).json({ message: 'Child and title are required' });
    }
    const log = await ActivityLog.create({
      parent: req.user.id,
      child,
      category: category || 'Learning',
      title,
      description,
      date: date || new Date(),
      durationMinutes: Number(durationMinutes) || 0,
    });
    const populated = await log.populate('child', 'name');
    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const log = await ActivityLog.findOneAndDelete({ _id: req.params.id, parent: req.user.id });
    if (!log) return res.status(404).json({ message: 'Activity log not found' });
    res.json({ message: 'Activity log deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
