const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');
const store = require('../store');
const { isConnected } = require('../config/db');

router.get('/', async (req, res, next) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ success: false, message: 'email query parameter is required' });
    const list = isConnected() ? await Enrollment.find({ customerEmail: email.toLowerCase() }).sort({ enrolledAt: -1 }).lean()
      : store.enrollments.filter(e => e.customerEmail.toLowerCase() === email.toLowerCase());
    res.json({ success: true, count: list.length, data: list });
  } catch (e) { next(e); }
});

router.patch('/:id/progress', async (req, res, next) => {
  try {
    let { progress, completedLessons } = req.body;
    if (progress !== undefined && (typeof progress !== 'number' || progress < 0 || progress > 100))
      return res.status(400).json({ success: false, message: 'progress must be a number between 0 and 100' });
    if (isConnected()) {
      const enr = await Enrollment.findById(req.params.id);
      if (!enr) return res.status(404).json({ success: false, message: 'Enrollment not found' });
      if (completedLessons !== undefined) { enr.completedLessons = Math.max(0, Math.min(enr.totalLessons, completedLessons)); enr.progress = enr.totalLessons ? Math.round((enr.completedLessons / enr.totalLessons) * 100) : 0; }
      if (progress !== undefined) { enr.progress = Math.round(progress); enr.completedLessons = Math.round((enr.progress / 100) * enr.totalLessons); }
      enr.status = enr.progress >= 100 ? 'completed' : enr.progress > 0 ? 'in-progress' : 'enrolled';
      enr.lastAccessedAt = new Date(); await enr.save();
      return res.json({ success: true, data: enr });
    }
    const enr = store.enrollments.find(e => e._id === req.params.id || e.enrollmentId === req.params.id);
    if (!enr) return res.status(404).json({ success: false, message: 'Enrollment not found' });
    if (completedLessons !== undefined) { enr.completedLessons = Math.max(0, Math.min(enr.totalLessons, completedLessons)); enr.progress = enr.totalLessons ? Math.round((enr.completedLessons / enr.totalLessons) * 100) : 0; }
    if (progress !== undefined) { enr.progress = Math.round(progress); enr.completedLessons = Math.round((enr.progress / 100) * enr.totalLessons); }
    enr.status = enr.progress >= 100 ? 'completed' : enr.progress > 0 ? 'in-progress' : 'enrolled';
    enr.lastAccessedAt = new Date();
    res.json({ success: true, data: enr });
  } catch (e) { next(e); }
});
module.exports = router;
