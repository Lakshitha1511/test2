const express = require('express');
const GrowthRecord = require('../models/GrowthRecord');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

router.get('/', async (req, res, next) => {
  try {
    const filter = { parent: req.user.id };
    if (req.query.childId) filter.child = req.query.childId;
    const records = await GrowthRecord.find(filter)
      .populate('child', 'name')
      .sort({ date: -1 });
    res.json(records);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { child, date, heightCm, weightKg, headCircumferenceCm, notes } = req.body;
    if (!child || heightCm === undefined || weightKg === undefined) {
      return res.status(400).json({ message: 'Child, height (cm), and weight (kg) are required' });
    }
    const record = await GrowthRecord.create({
      parent: req.user.id,
      child,
      date: date || new Date(),
      heightCm: Number(heightCm),
      weightKg: Number(weightKg),
      headCircumferenceCm: headCircumferenceCm ? Number(headCircumferenceCm) : null,
      notes,
    });
    const populated = await record.populate('child', 'name');
    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const record = await GrowthRecord.findOneAndDelete({ _id: req.params.id, parent: req.user.id });
    if (!record) return res.status(404).json({ message: 'Growth record not found' });
    res.json({ message: 'Growth record deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
