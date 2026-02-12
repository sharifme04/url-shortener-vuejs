const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema({
  shortCode: { type: String, required: true, unique: true },
  originalUrl: { type: String, required: true },
  customAlias: { type: String, unique: true, sparse: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  description: String,
  expiresAt: Date,
  isActive: { type: Boolean, default: true },
  clicks: { type: Number, default: 0 },
  lastClickedAt: Date
}, { timestamps: true });

module.exports = mongoose.model('Link', linkSchema);
