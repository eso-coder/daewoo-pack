const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
  },
  nameUz: {
    type: String,
    trim: true,
  },
  category: {
    type: String,
    enum: ['tamaki', 'ichimlik', 'oziq-ovqat', 'sanoat', 'custom'],
    required: [true, 'Category is required'],
  },
  description: {
    type: String,
    trim: true,
  },
  material: {
    type: String,
    trim: true,
  },
  thickness: {
    type: String,
    trim: true,
  },
  sizes: {
    type: [String],
    default: [],
  },
  minOrder: {
    type: Number,
    min: 1,
  },
  image: {
    type: String,
    trim: true,
  },
  tags: {
    type: [String],
    default: [],
  },
  forPartner: {
    type: String,
    trim: true,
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

// Text index for search
productSchema.index({ name: 'text', nameUz: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Product', productSchema);
