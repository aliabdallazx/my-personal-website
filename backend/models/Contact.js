const mongoose = require('mongoose');
const validator = require('validator');
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2 },
  email: { type: String, required: true, trim: true, lowercase: true,
    validate: { validator: validator.isEmail } },
  message: { type: String, required: true, trim: true, minlength: 10 },
  status: { type: String, enum: ['unread', 'read', 'replied'], default: 'unread' },
  ipAddress: String, userAgent: String, createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Contact', contactSchema);