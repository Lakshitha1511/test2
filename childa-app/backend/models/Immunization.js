const mongoose = require('mongoose');

const immunizationSchema = new mongoose.Schema(
  {
    parent: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    child: { type: mongoose.Schema.Types.ObjectId, ref: 'Child', required: true },
    vaccineName: { type: String, required: true, trim: true },
    dose: { type: String, trim: true, default: 'Dose 1' },
    dueDate: { type: Date, required: true },
    administeredDate: { type: Date, default: null },
    status: { type: String, enum: ['Scheduled', 'Completed', 'Overdue'], default: 'Scheduled' },
    provider: { type: String, trim: true, default: '' },
    notes: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Immunization', immunizationSchema);
