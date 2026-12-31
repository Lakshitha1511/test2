const express = require('express');
const Immunization = require('../models/Immunization');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

router.get('/', async (req, res, next) => {
  try {
    const filter = { parent: req.user.id };
    if (req.query.childId) filter.child = req.query.childId;
    const items = await Immunization.find(filter)
      .populate('child', 'name')
      .sort({ dueDate: 1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { child, vaccineName, dose, dueDate, administeredDate, status, provider, notes } = req.body;
    if (!child || !vaccineName || !dueDate) {
      return res.status(400).json({ message: 'Child, vaccine name, and due date are required' });
    }
    const item = await Immunization.create({
      parent: req.user.id,
      child,
      vaccineName,
      dose,
      dueDate,
      administeredDate: administeredDate || null,
      status: status || 'Scheduled',
      provider,
      notes,
    });
    const populated = await item.populate('child', 'name');
    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const item = await Immunization.findOneAndUpdate(
      { _id: req.params.id, parent: req.user.id },
      req.body,
      { new: true, runValidators: true }
    ).populate('child', 'name');
    if (!item) return res.status(404).json({ message: 'Immunization record not found' });
    res.json(item);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const item = await Immunization.findOneAndDelete({ _id: req.params.id, parent: req.user.id });
    if (!item) return res.status(404).json({ message: 'Immunization record not found' });
    res.json({ message: 'Immunization record deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
