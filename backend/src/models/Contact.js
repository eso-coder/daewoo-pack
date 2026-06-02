const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: [true, 'Kompaniya nomi kiritilishi shart'],
    trim: true,
  },
  fullName: {
    type: String,
    required: [true, "To'liq ism kiritilishi shart"],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Telefon raqami kiritilishi shart'],
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  productType: {
    type: String,
    enum: ['tamaki', 'ichimlik', 'oziq-ovqat', 'sanoat', 'custom', 'boshqa'],
  },
  monthlyVolume: {
    type: String,
    trim: true,
  },
  message: {
    type: String,
    trim: true,
  },
  productName: {
    type: String,
    trim: true,
  },
  requestType: {
    type: String,
    enum: ['buyurtma', 'maslahat', 'hamkorlik', 'boshqa'],
    default: 'buyurtma',
  },
  status: {
    type: String,
    enum: ['yangi', 'korildi', 'jarayonda', 'yopildi'],
    default: 'yangi',
  },
  source: {
    type: String,
    default: 'website',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
  },
});

module.exports = mongoose.model('Contact', contactSchema);
