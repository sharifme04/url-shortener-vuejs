const mongoose = require('mongoose');

const clickSchema = new mongoose.Schema({
  link: { type: mongoose.Schema.Types.ObjectId, ref: 'Link', required: true },
  clickedAt: { type: Date, default: Date.now },
  ipAddress: String,
  country: String,
  city: String,
  device: String,
  browser: String,
  os: String,
  referrer: String,
  userAgent: String
});

module.exports = mongoose.model('Click', clickSchema);
