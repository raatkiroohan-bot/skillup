require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const { connectDB, isConnected } = require('./config/db');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/images', express.static(path.join(__dirname, 'public', 'images')));
let dbPromise;
function ensureDb() {
  if (!dbPromise) dbPromise = connectDB();
  return dbPromise;
}

app.get('/api/ping', (req, res) => res.json({ success: true, pong: true, service: 'skillup-api', time: new Date().toISOString() }));
app.use('/api', async (req, res, next) => {
  if (req.path === '/ping') return next();
  await ensureDb();
  next();
});
app.get('/api/health', (req, res) => res.json({ success: true, status: 'ok', db: isConnected() ? 'mongodb' : 'in-memory', courses: require('./store').courses.length }));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/enrollments', require('./routes/enrollments'));
app.use('/api/newsletter', require('./routes/newsletter'));
app.use(notFound);
app.use(errorHandler);
const PORT = process.env.PORT || 5000;
if (!process.env.VERCEL && require.main === module) {
  ensureDb().then(() => app.listen(PORT, () => console.log(`SkillUp API running on http://localhost:${PORT}`)));
}
module.exports = app;
