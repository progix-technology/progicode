import dns from 'node:dns';
import mongoose from 'mongoose';
import { setTimeout as delay } from 'node:timers/promises';

mongoose.set('sanitizeFilter', true);
mongoose.set('bufferCommands', false);

// Some local networks use DNS resolvers that fail on MongoDB Atlas SRV records.
// Allow a configurable public DNS fallback before the Mongo driver resolves them.
const dnsServers = (process.env.DNS_SERVERS || '')
  .split(',')
  .map((server) => server.trim())
  .filter(Boolean);

try {
  if (dnsServers.length) dns.setServers(dnsServers);
} catch (error) {
  console.warn('Unable to configure DNS fallback:', error.message);
}

export async function connectDB() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required');
  const options = {
    serverSelectionTimeoutMS: 5000, connectTimeoutMS: 5000, socketTimeoutMS: 45000,
    minPoolSize: 0, maxPoolSize: 20, waitQueueTimeoutMS: 3000,
    heartbeatFrequencyMS: 5000, retryReads: true, retryWrites: true,
  };
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      await mongoose.connect(process.env.MONGO_URI, options);
      console.log('MongoDB connected');
      return;
    } catch (error) {
      const transient = ['MongoServerSelectionError', 'MongooseServerSelectionError', 'MongoNetworkError', 'MongoNetworkTimeoutError'].includes(error.name)
        || ['ENOTFOUND', 'ETIMEOUT', 'EAI_AGAIN', 'ECONNREFUSED', 'ECONNRESET', 'ESERVFAIL'].includes(error.code);
      if (!transient || attempt === 3) {
        throw new Error(`MongoDB connection failed (${error.name}, ${error.code || 'no code'}, attempt ${attempt})`);
      }
      console.warn(`MongoDB unavailable, retrying after attempt ${attempt}`);
      await delay(1000 * attempt);
    }
  }
}

export function isDatabaseReady() {
  return mongoose.connection.readyState === 1;
}
