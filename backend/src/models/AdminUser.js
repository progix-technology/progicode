import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const adminUserSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        password: { type: String, required: true, minlength: 8, select: false },
        role: { type: String, enum: ['super_admin', 'editor', 'counsellor'], default: 'super_admin' },
        isActive: { type: Boolean, default: true },
        tokenVersion: { type: Number, default: 0, select: false },
        lastLoginAt: { type: Date },
        failures: { type: Number, default: 0, select: false },
        lockedUntil: { type: Date, select: false },
        challenge: { type: String, select: false },
        otpHash: { type: String, select: false },
        otpExpiry: { type: Date, select: false },
    },
    { timestamps: true }
);

const SALT_ROUNDS = 12;

adminUserSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    this.password = await bcrypt.hash(this.password, salt);
});

adminUserSchema.methods.comparePassword = async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model('AdminUser', adminUserSchema);
