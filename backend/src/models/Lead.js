import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['enquiry', 'demo', 'apprenticeship', 'contact'],
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true, default: '' },
    phone: { type: String, required: true, trim: true },
    city: { type: String, default: '' },
    trainingMode: { type: String, default: '' },
    course: { type: String, default: '' },
    preferredBatch: { type: String, default: '' },
    preferredDate: { type: String, default: '' },
    preferredTime: { type: String, default: '' },
    college: { type: String, default: '' },
    qualification: { type: String, default: '' },
    duration: { type: String, default: '' },
    subject: { type: String, default: '' },
    message: { type: String, default: '' },
    resumeUrl: { type: String, select: false }, // Historical, unverified links.
    resumeId: { type: String, unique: true, sparse: true },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Demo Scheduled', 'Enrolled', 'Closed'],
      default: 'New',
      index: true,
    },
    adminNotes: { type: String, default: '' },
    ipAddress: { type: String, default: '' },
    expiresAt: { type: Date, default: () => new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), expires: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Lead', leadSchema);
