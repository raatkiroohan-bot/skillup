require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const { ensureSrvDns } = require('../config/db');
const coursesData = require('../data/courses');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/skillup';
  ensureSrvDns(uri);
  await mongoose.connect(uri);
  await Course.deleteMany({});
  await Enrollment.deleteMany({});
  const created = await Course.insertMany(coursesData);
  const bySlug = Object.fromEntries(created.map(c => [c.slug, c]));
  const total = (c) => c.curriculum.reduce((s, m) => s + m.lessons, 0);
  const demos = [
    { enrollmentId: 'EN-DEMO001', orderId: 'SU-DEMO001', customerEmail: 'demo@skillup.in', customerName: 'Demo Student', courseId: String(bySlug['performance-marketing-mastery']._id), courseSlug: 'performance-marketing-mastery', courseTitle: bySlug['performance-marketing-mastery'].title, thumbnail: bySlug['performance-marketing-mastery'].thumbnail, progress: 65, completedLessons: 27, totalLessons: total(bySlug['performance-marketing-mastery']), status: 'in-progress' },
    { enrollmentId: 'EN-DEMO002', orderId: 'SU-DEMO002', customerEmail: 'demo@skillup.in', customerName: 'Demo Student', courseId: String(bySlug['full-stack-web-development-mern']._id), courseSlug: 'full-stack-web-development-mern', courseTitle: bySlug['full-stack-web-development-mern'].title, thumbnail: bySlug['full-stack-web-development-mern'].thumbnail, progress: 100, completedLessons: 61, totalLessons: total(bySlug['full-stack-web-development-mern']), status: 'completed' }
  ];
  await Enrollment.insertMany(demos);
  console.log(`Seeded ${created.length} courses and ${demos.length} demo enrollments for demo@skillup.in`);
  await mongoose.disconnect();
}
seed().catch(e => { console.error(e); process.exit(1); });
