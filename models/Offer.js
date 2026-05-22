const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  subtitle: { type: String, default: '' },
  badge:    { type: String, default: '' },
  emoji:    { type: String, default: '🛒' },
  bg:       { type: String, default: '#D100BC' },
  textColor:{ type: String, default: '#ffffff' },
  isActive: { type: Boolean, default: true },
  order:    { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('WebOffer', offerSchema);