const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['timeline', 'team', 'value', 'achievement'],
    required: [true, 'Type is required'],
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  titleUz: {
    type: String,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  year:  { type: Number },
  order: { type: Number, default: 0 },
  image: { type: String, trim: true },
  role:  { type: String, trim: true },
  icon:  { type: String, trim: true },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('About', aboutSchema);
