const mongoose = require('mongoose');
const CourseSchema = new mongoose.Schema({
  title: { type: String, required: true }, slug: { type: String, required: true, unique: true },
  category: { type: String, required: true, enum: ['Digital Marketing','Google Ads','Meta Ads','Web Development','Data Analytics','Business','Graphic Design'] },
  description: { type: String, required: true }, price: { type: Number, required: true, min: 0 }, mrp: Number,
  thumbnail: String, instructor: { name: String, role: String, avatar: String, bio: String },
  curriculum: [{ title: String, lessons: Number, duration: String }],
  outcomes: [String], duration: String,
  level: { type: String, enum: ['Beginner','Intermediate','Advanced'], default: 'Beginner' },
  rating: { type: Number, default: 4.5 }, students: { type: Number, default: 0 },
  language: String, isFeatured: { type: Boolean, default: false }, isBestSeller: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.models.Course || mongoose.model('Course', CourseSchema);
