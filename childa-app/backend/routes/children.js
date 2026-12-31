const express = require('express');
const Child = require('../models/Child');
const Immunization = require('../models/Immunization');
const GrowthRecord = require('../models/GrowthRecord');
const ActivityLog = require('../models/ActivityLog');
const Appointment = require('../models/Appointment');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

router.get('/', async (req, res, next) => {
  try {
    const children = await Child.find({ parent: req.user.id }).sort({ createdAt: -1 });
    res.json(children);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, dateOfBirth, gender, bloodGroup, allergies, notes } = req.body;
    if (!name || !dateOfBirth) {
      return res.status(400).json({ message: 'Name and date of birth are required' });
    }
    const child = await Child.create({
      parent: req.user.id,
      name,
      dateOfBirth,
      gender,
      bloodGroup,
      allergies: Array.isArray(allergies)
        ? allergies
        : typeof allergies === 'string' && allergies.trim()
        ? allergies.split(',').map((a) => a.trim()).filter(Boolean)
        : [],
      notes,
    });
    res.status(201).json(child);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (typeof payload.allergies === 'string') {
      payload.allergies = payload.allergies
        .split(',')
        .map((a) => a.trim())
        .filter(Boolean);
    }
    const child = await Child.findOneAndUpdate(
      { _id: req.params.id, parent: req.user.id },
      payload,
      { new: true, runValidators: true }
    );
    if (!child) return res.status(404).json({ message: 'Child profile not found' });
    res.json(child);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const child = await Child.findOneAndDelete({ _id: req.params.id, parent: req.user.id });
    if (!child) return res.status(404).json({ message: 'Child profile not found' });
    await Promise.all([
      Immunization.deleteMany({ child: child._id, parent: req.user.id }),
      GrowthRecord.deleteMany({ child: child._id, parent: req.user.id }),
      ActivityLog.deleteMany({ child: child._id, parent: req.user.id }),
      Appointment.deleteMany({ child: child._id, parent: req.user.id }),
    ]);
    res.json({ message: 'Child profile deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
