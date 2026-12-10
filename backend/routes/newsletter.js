const express = require('express');
const router = express.Router();
const Subscriber = require('../models/Subscriber');
const store = require('../store');
const { isConnected } = require('../config/db');
const { emailRe } = require('../middleware/validate');
router.post('/', async (req, res, next) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    if (!emailRe.test(email)) return res.status(400).json({ success: false, message: 'Please enter a valid email address' });
    if (isConnected()) {
      const existing = await Subscriber.findOne({ email });
      if (existing) return res.json({ success: true, message: 'You are already subscribed' });
      await Subscriber.create({ email });
    } else {
      if (store.subscribers.includes(email)) return res.json({ success: true, message: 'You are already subscribed' });
      store.subscribers.push(email);
    }
    res.status(201).json({ success: true, message: 'Subscribed successfully. Welcome to SkillUp!' });
  } catch (e) { next(e); }
});
module.exports = router;
