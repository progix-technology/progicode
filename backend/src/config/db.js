import dns from 'node:dns';
import mongoose from 'mongoose';

mongoose.set('sanitizeFilter', true);

// Some local networks use DNS resolvers that fail on MongoDB Atlas SRV records.
// Allow a configurable public DNS fallback before the Mongo driver resolves them.
const dnsServers = (process.env.DNS_SERVERS || '1.1.1.1,8.8.8.8')
  .split(',')
  .map((server) => server.trim())
  .filter(Boolean);

try {
  dns.setServers(dnsServers);
} catch (error) {
  console.warn('Unable to configure DNS fallback:', error.message);
}

export async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    process.exit(1);
  }
}

export function isDatabaseReady() {
  return mongoose.connection.readyState === 1;
}
