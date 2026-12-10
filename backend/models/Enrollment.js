const mongoose = require('mongoose');
const EnrollmentSchema = new mongoose.Schema({
  enrollmentId: { type: String, required: true, unique: true },
  orderId: String, customerEmail: { type: String, required: true }, customerName: String,
  courseId: String, courseSlug: String, courseTitle: String, thumbnail: String,
  progress: { type: Number, default: 0, min: 0, max: 100 },
  completedLessons: { type: Number, default: 0 }, totalLessons: { type: Number, default: 0 },
  status: { type: String, enum: ['enrolled','in-progress','completed'], default: 'enrolled' },
  enrolledAt: { type: Date, default: Date.now }, lastAccessedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.models.Enrollment || mongoose.model('Enrollment', EnrollmentSchema);
