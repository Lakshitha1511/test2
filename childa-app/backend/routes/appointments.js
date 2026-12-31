const express = require('express');
const Appointment = require('../models/Appointment');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

router.get('/', async (req, res, next) => {
  try {
    const filter = { parent: req.user.id };
    if (req.query.childId) filter.child = req.query.childId;
    const appointments = await Appointment.find(filter)
      .populate('child', 'name')
      .sort({ date: 1 });
    res.json(appointments);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { child, title, doctor, location, date, status, notes } = req.body;
    if (!child || !title || !date) {
      return res.status(400).json({ message: 'Child, title, and date are required' });
    }
    const appointment = await Appointment.create({
      parent: req.user.id,
      child,
      title,
      doctor,
      location,
      date,
      status: status || 'Upcoming',
      notes,
    });
    const populated = await appointment.populate('child', 'name');
    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const appointment = await Appointment.findOneAndUpdate(
      { _id: req.params.id, parent: req.user.id },
      req.body,
      { new: true, runValidators: true }
    ).populate('child', 'name');
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json(appointment);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const appointment = await Appointment.findOneAndDelete({ _id: req.params.id, parent: req.user.id });
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json({ message: 'Appointment deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
