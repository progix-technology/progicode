import mongoose from 'mongoose';
import slugify from 'slugify';
import { seoSubSchema } from './SeoSubSchema.js';

const programSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        slug: { type: String, unique: true, lowercase: true, index: true },
        shortDescription: { type: String, required: true },
        description: { type: String, required: true },
        image: { type: String, required: true },
        duration: { type: String, required: true },
        timing: { type: String, default: 'Mon-Sat: 10:00 AM - 6:00 PM' },
        mode: { type: String, default: 'Offline Classroom' },
        eligibility: [{ type: String }],
        technologies: [{ type: String }],
        outcomes: [{ type: String }],
        methodology: [{ type: String }],
        highlights: [{ type: String }],
        cta: { type: String, default: 'Enquire Now' },
        order: { type: Number, default: 0 },
        isActive: { type: Boolean, default: true },
        seo: { type: seoSubSchema, default: () => ({}) },
    },
    { timestamps: true }
);

programSchema.pre('validate', async function () {
    if (!this.slug && this.title) {
        this.slug = slugify(this.title, { lower: true, strict: true });
    }
});

export default mongoose.model('Program', programSchema);