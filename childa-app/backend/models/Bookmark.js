const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    itemId: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, trim: true, default: 'Article' },
    description: { type: String, trim: true, default: '' },
    url: { type: String, trim: true, default: '/' },
  },
  { timestamps: true }
);

bookmarkSchema.index({ user: 1, itemId: 1 }, { unique: true });

module.exports = mongoose.model('Bookmark', bookmarkSchema);
