import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { ensureDatabaseSeeded } from './ensureSeed.js';

await connectDB();
await ensureDatabaseSeeded({ forceSync: true });
await mongoose.disconnect();
console.log('Database seeded & synced successfully.');
