import mongoose from 'mongoose';

const owner = { type: mongoose.Schema.Types.ObjectId, ref: 'AdminUser', index: true };
export const Session = mongoose.model('AdminSession', new mongoose.Schema({
  adminId: owner, ip: String, agent: String, version: Number,
  expiresAt: { type: Date, expires: 0 },
}, { timestamps: true }));

export const LoginEvent = mongoose.model('LoginEvent', new mongoose.Schema({
  adminId: owner, event: String, ip: String, agent: String,
  createdAt: { type: Date, default: Date.now, expires: 90 * 86400 },
}));
