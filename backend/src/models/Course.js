import mongoose from 'mongoose';
import slugify from 'slugify';
import { seoSubSchema } from './SeoSubSchema.js';

const syllabusModuleSchema = new mongoose.Schema(
    {
        module: { type: String, required: true },
        title: { type: String, required: true },
        topics: [{ type: String }],
    },
    { _id: false }
);

const courseSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        slug: { type: String, unique: true, lowercase: true, index: true },
        shortDescription: { type: String, required: true },
        description: { type: String, required: true },
        thumbnail: { type: String, required: true },
        duration: { type: String, required: true },
        mode: { type: String, default: 'Offline Classroom' },
        level: { type: String, default: 'Beginner to Intermediate' },
        category: {
            type: String,
            enum: [
                'web-development',
                'programming',
                'mobile-development',
                'data-ai',
                'digital-marketing',
                'designing',
                'career-tracks',
            ],
            required: true,
        },
        fees: { type: String, default: 'Contact for Fees' },
        skills: [{ type: String }],
        syllabus: [syllabusModuleSchema],
        projects: [{ type: String }],
        careerPaths: [{ type: String }],
        faqs: [{ q: String, a: String }],
        relatedCourses: [{ type: String }],
        order: { type: Number, default: 0 },
        isActive: { type: Boolean, default: true },
        seo: { type: seoSubSchema, default: () => ({}) },
    },
    { timestamps: true }
);

courseSchema.pre('validate', async function () {
    if (!this.slug && this.title) {
        this.slug = slugify(this.title, { lower: true, strict: true });
    }
});

export default mongoose.model('Course', courseSchema);