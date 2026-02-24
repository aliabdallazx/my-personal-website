const mongoose = require('mongoose');
const validator = require('validator');
const newsletterSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, trim: true, lowercase: true,
    validate: { validator: validator.isEmail } },
  status: { type: String, enum: ['active', 'unsubscribed'], default: 'active' },
  subscribedAt: { type: Date, default: Date.now }, ipAddress: String, userAgent: String
});
module.exports = mongoose.model('Newsletter', newsletterSchema);