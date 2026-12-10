const dns = require('dns');
const mongoose = require('mongoose');

function ensureSrvDns(uri) {
  if (
    typeof uri === 'string' &&
    uri.startsWith('mongodb+srv://') &&
    dns.getServers().every((s) => s === '127.0.0.1' || s === '::1')
  ) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }
}

async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/skillup';
  try {
    ensureSrvDns(uri);
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    console.log('MongoDB connected');
    return true;
  } catch (err) {
    console.log('MongoDB not available — running in-memory demo mode:', err.message);
    return false;
  }
}
module.exports = { connectDB, isConnected: () => mongoose.connection.readyState === 1, ensureSrvDns };
