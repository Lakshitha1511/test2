const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema(
  {
    parent: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    child: { type: mongoose.Schema.Types.ObjectId, ref: 'Child', required: true },
    category: {
      type: String,
      enum: ['Nutrition', 'Sleep', 'Learning', 'Play', 'Health', 'Milestone'],
      default: 'Learning',
    },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: '' },
    date: { type: Date, required: true, default: Date.now },
    durationMinutes: { type: Number, min: 0, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ActivityLog', activityLogSchema);
