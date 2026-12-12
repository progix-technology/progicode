import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  _id: String,
  publicId: String,
  encoding: { type: String, enum: ['identity', 'gzip'], default: 'identity' },
  resourceType: { type: String, enum: ['raw', 'image'], required: true },
  localBytes: { type: Buffer, select: false },
  expiresAt: { type: Date, required: true, expires: 0 },
});

export default mongoose.model('ResumeUpload', schema);
