const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const store = require('../store');
const { isConnected } = require('../config/db');

function allCourses() { return isConnected() ? null : store.courses; }
function normalise(c) { const o = c.toObject ? c.toObject() : { ...c }; o.totalLessons = (o.curriculum || []).reduce((s, m) => s + (m.lessons || 0), 0); return o; }

router.get('/', async (req, res, next) => {
  try {
    let list = isConnected() ? (await Course.find().lean()).map(normalise) : store.courses.map(normalise);
    const { category, search, minPrice, maxPrice, sort } = req.query;
    if (category && category !== 'All') list = list.filter(c => c.category === category);
    if (search) { const q = search.toLowerCase(); list = list.filter(c => (c.title + ' ' + c.description + ' ' + c.category + ' ' + (c.instructor?.name || '')).toLowerCase().includes(q)); }
    if (minPrice) list = list.filter(c => c.price >= Number(minPrice));
    if (maxPrice) list = list.filter(c => c.price <= Number(maxPrice));
    if (sort === 'price-low') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-high') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sort === 'popular') list.sort((a, b) => b.students - a.students);
    res.json({ success: true, count: list.length, data: list });
  } catch (e) { next(e); }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const course = isConnected() ? await Course.findOne({ slug: req.params.slug }).lean() : store.courses.find(c => c.slug === req.params.slug);
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
    res.json({ success: true, data: normalise(course) });
  } catch (e) { next(e); }
});
module.exports = router;
