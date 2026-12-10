// In-memory fallback used when MongoDB is unavailable. Same data as seed.
const coursesData = require('./data/courses');
let courses = coursesData.map((c, i) => ({ ...c, _id: `course_${i + 1}`, totalLessons: c.curriculum.reduce((s, m) => s + m.lessons, 0) }));
let orders = [];
let enrollments = [
  { _id: 'enr_demo1', enrollmentId: 'EN-DEMO001', orderId: 'SU-DEMO001', customerEmail: 'demo@skillup.in', customerName: 'Demo Student', courseId: courses[0]._id, courseSlug: courses[0].slug, courseTitle: courses[0].title, thumbnail: courses[0].thumbnail, progress: 65, completedLessons: 27, totalLessons: 48, status: 'in-progress', enrolledAt: new Date(Date.now() - 12 * 864e5), lastAccessedAt: new Date() },
  { _id: 'enr_demo2', enrollmentId: 'EN-DEMO002', orderId: 'SU-DEMO002', customerEmail: 'demo@skillup.in', customerName: 'Demo Student', courseId: courses[3]._id, courseSlug: courses[3].slug, courseTitle: courses[3].title, thumbnail: courses[3].thumbnail, progress: 100, completedLessons: 61, totalLessons: 61, status: 'completed', enrolledAt: new Date(Date.now() - 40 * 864e5), lastAccessedAt: new Date(Date.now() - 864e5) }
];
let subscribers = [];
module.exports = { courses, orders, enrollments, subscribers };
