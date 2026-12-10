const mongoose = require('mongoose');
const SubscriberSchema = new mongoose.Schema({ email: { type: String, required: true, unique: true }, subscribedAt: { type: Date, default: Date.now } });
module.exports = mongoose.models.Subscriber || mongoose.model('Subscriber', SubscriberSchema);
