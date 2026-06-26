const mongoose = require('mongoose');

const daySchema = new mongoose.Schema({
  dayNumber: { type: Number, required: true },
  topic: { type: String, required: true },
  postType: {
    type: String,
    enum: ['Story', 'Tip', 'Poll', 'Achievement'],
    required: true,
  },
  caption: { type: String, required: true },
  hashtags: [{ type: String }],
  bestTimeToPost: { type: String, default: '9:00 AM' },
  isDone: { type: Boolean, default: false },
  doneAt: { type: Date, default: null },
});

const planSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  dreamRole: { type: String, required: true },
  timeline: { type: Number, required: true },
  days: [daySchema],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Plan', planSchema);
