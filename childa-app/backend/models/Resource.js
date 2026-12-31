const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['Article', 'Law', 'Education', 'Video'],
      default: 'Article',
    },
    category: { type: String, trim: true, default: 'Child Rights' },
    description: { type: String, required: true, trim: true },
    url: { type: String, trim: true, default: '' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resource', resourceSchema);
