const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const Order = require('../models/Order');
const Enrollment = require('../models/Enrollment');
const store = require('../store');
const { isConnected } = require('../config/db');
const { validateOrder } = require('../middleware/validate');

function makeId(prefix) { return `${prefix}-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`; }

// POST /api/orders — isolated order+enrollment flow.
// NEVER trusts price/total from the frontend: price is looked up server-side.
router.post('/', async (req, res, next) => {
  try {
    const errors = validateOrder(req.body);
    if (Object.keys(errors).length) return res.status(400).json({ success: false, message: 'Please fix the highlighted fields', errors });
    const { name, email, phone, courseId, courseSlug, paymentMethod } = req.body;
    // Server-side price lookup
    let course = null;
    if (isConnected()) {
      course = courseId ? await Course.findById(courseId) : await Course.findOne({ slug: courseSlug });
      if (course) course = course.toObject();
    } else {
      course = store.courses.find(c => (courseId && String(c._id) === String(courseId)) || (courseSlug && c.slug === courseSlug));
    }
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
    const total = course.price; // recalculated server-side; req.body.price/total ignored
    const totalLessons = (course.curriculum || []).reduce((s, m) => s + (m.lessons || 0), 0);
    const orderId = makeId('SU');
    const enrollmentId = makeId('EN');
    const orderData = { orderId, customer: { name: name.trim(), email: email.trim().toLowerCase(), phone: String(phone).slice(-10) }, course: { courseId: String(course._id), title: course.title, price: course.price, thumbnail: course.thumbnail }, total, currency: 'INR', paymentMethod: paymentMethod || 'demo', status: 'confirmed' };
    const enrollmentData = { enrollmentId, orderId, customerEmail: email.trim().toLowerCase(), customerName: name.trim(), courseId: String(course._id), courseSlug: course.slug, courseTitle: course.title, thumbnail: course.thumbnail, progress: 0, completedLessons: 0, totalLessons, status: 'enrolled' };
    if (isConnected()) { await Order.create(orderData); await Enrollment.create(enrollmentData); }
    else { store.orders.push({ ...orderData, _id: orderId, createdAt: new Date() }); store.enrollments.push({ ...enrollmentData, _id: enrollmentId, enrolledAt: new Date(), lastAccessedAt: new Date() }); }
    res.status(201).json({ success: true, orderId, total, currency: 'INR', course: orderData.course, enrollmentId, status: 'confirmed', createdAt: new Date().toISOString() });
  } catch (e) { next(e); }
});

router.get('/:orderId', async (req, res, next) => {
  try {
    const order = isConnected() ? await Order.findOne({ orderId: req.params.orderId }).lean() : store.orders.find(o => o.orderId === req.params.orderId);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, data: order });
  } catch (e) { next(e); }
});
module.exports = router;
