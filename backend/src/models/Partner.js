const mongoose = require('mongoose');

const partnerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Partner name is required'],
    trim: true,
  },
  nameRu: {
    type: String,
    trim: true,
  },
  industry: {
    type: String,
    enum: ['tamaki', 'ichimlik', 'oziq-ovqat', 'sanoat', 'boshqa'],
    required: [true, 'Industry is required'],
  },
  description: {
    type: String,
    trim: true,
  },
  descriptionUz: {
    type: String,
    trim: true,
  },
  logo: {
    type: String,
    trim: true,
  },
  since: {
    type: Number,
    min: 1990,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  productTypes: {
    type: [String],
    default: [],
  },
  annualVolume: {
    type: String,
    trim: true,
  },
  testimonial: {
    text:     { type: String, trim: true },
    author:   { type: String, trim: true },
    position: { type: String, trim: true },
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Partner', partnerSchema);
