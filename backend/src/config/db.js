import mongoose from 'mongoose';

mongoose.set('sanitizeFilter', true);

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
