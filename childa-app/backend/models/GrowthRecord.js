const mongoose = require('mongoose');

const growthRecordSchema = new mongoose.Schema(
  {
    parent: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    child: { type: mongoose.Schema.Types.ObjectId, ref: 'Child', required: true },
    date: { type: Date, required: true, default: Date.now },
    heightCm: { type: Number, required: true, min: 0 },
    weightKg: { type: Number, required: true, min: 0 },
    headCircumferenceCm: { type: Number, min: 0, default: null },
    notes: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('GrowthRecord', growthRecordSchema);
