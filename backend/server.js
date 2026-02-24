require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const Contact = require('./models/Contact');
const Newsletter = require('./models/Newsletter');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5500' }));
app.use(express.json({ limit: '10kb' }));
app.use('/api/', rateLimit({ windowMs: 15*60*1000, max: 100 }));

mongoose.connect(process.env.MONGODB_URI).then(() => console.log('MongoDB connected'));

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name?.trim() || name.length < 2) return res.status(400).json({ success: false, errors: ['Name too short'] });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ success: false, errors: ['Invalid email'] });
    if (!message?.trim() || message.length < 10) return res.status(400).json({ success: false, errors: ['Message too short'] });
    const contact = new Contact({ name, email, message, ipAddress: req.ip, userAgent: req.get('User-Agent') });
    await contact.save();
    res.status(201).json({ success: true, message: 'Message sent!' });
  } catch (e) { res.status(500).json({ success: false, message: 'Server error' }); }
});

app.post('/api/newsletter', async (req, res) => {
  try {
    const { email } = req.body;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ success: false, message: 'Invalid email' });
    let sub = await Newsletter.findOne({ email: email.toLowerCase() });
    if (sub) return res.status(200).json({ success: true, message: 'Already subscribed' });
    sub = new Newsletter({ email, ipAddress: req.ip, userAgent: req.get('User-Agent') });
    await sub.save();
    res.status(201).json({ success: true, message: 'Subscribed!' });
  } catch (e) { res.status(500).json({ success: false, message: 'Server error' }); }
});

app.listen(process.env.PORT || 5000, () => console.log('Server running'));