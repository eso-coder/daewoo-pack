const mongoose = require('mongoose');

const manufacturingSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['process', 'equipment', 'certificate'],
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
  order: {
    type: Number,
    default: 0,
  },
  icon: {
    type: String,
    trim: true,
  },
  specs: [
    {
      key:   { type: String, trim: true },
      value: { type: String, trim: true },
    },
  ],
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Manufacturing', manufacturingSchema);
