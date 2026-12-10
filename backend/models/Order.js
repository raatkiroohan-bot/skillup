const mongoose = require('mongoose');
const OrderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customer: { name: { type: String, required: true }, email: { type: String, required: true }, phone: { type: String, required: true } },
  course: { courseId: String, title: String, price: Number, thumbnail: String },
  total: { type: Number, required: true }, currency: { type: String, default: 'INR' },
  paymentMethod: { type: String, default: 'demo' }, status: { type: String, default: 'confirmed' },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.models.Order || mongoose.model('Order', OrderSchema);
