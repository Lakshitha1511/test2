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
    const parent = req.user.id;
    const [
      childrenCount,
      pendingVaccines,
      completedVaccines,
      upcomingAppointments,
      recentActivities,
      latestGrowth,
    ] = await Promise.all([
      Child.countDocuments({ parent }),
      Immunization.countDocuments({ parent, status: { $ne: 'Completed' } }),
      Immunization.countDocuments({ parent, status: 'Completed' }),
      Appointment.find({ parent, status: 'Upcoming' })
        .populate('child', 'name')
        .sort({ date: 1 })
        .limit(5),
      ActivityLog.find({ parent }).populate('child', 'name').sort({ date: -1 }).limit(5),
      GrowthRecord.find({ parent }).populate('child', 'name').sort({ date: -1 }).limit(5),
    ]);

    res.json({
      stats: {
        childrenCount,
        pendingVaccines,
        completedVaccines,
        upcomingAppointmentsCount: upcomingAppointments.length,
      },
      upcomingAppointments,
      recentActivities,
      latestGrowth,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
