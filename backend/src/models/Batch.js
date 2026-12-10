import mongoose from 'mongoose';

const batchSchema = new mongoose.Schema(
    {
        courseSlug: { type: String, required: true, index: true },
        courseTitle: { type: String, required: true },
        batchName: { type: String, required: true },
        startDate: { type: String, required: true },
        endDate: { type: String, default: '' },
        duration: { type: String, required: true },
        timing: { type: String, required: true },
        mode: { type: String, default: 'Offline Classroom' },
        seatsTotal: { type: Number, required: true, default: 20 },
        seatsAvailable: { type: Number, required: true, default: 15 },
        trainer: { type: String, default: 'Senior Engineer Mentor' },
        location: {
            type: String,
            default: 'ProgiCode Center, Gomti Nagar, Lucknow',
        },
        fees: { type: String, default: 'Contact for Fees' },
        status: {
            type: String,
            enum: ['Upcoming', 'Ongoing', 'Filling Fast', 'Full'],
            default: 'Upcoming',
        },
        isDemoAvailable: { type: Boolean, default: true },
        demoDate: { type: String, default: '' },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

export default mongoose.model('Batch', batchSchema);