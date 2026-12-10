import mongoose from 'mongoose';

const seoPageSchema = new mongoose.Schema(
    {
        routePath: { type: String, required: true, unique: true, trim: true },
        pageName: { type: String, required: true },
        metaTitle: { type: String, required: true },
        metaDescription: { type: String, required: true },
        keywords: [{ type: String }],
        canonicalUrl: { type: String, default: '' },
        ogImage: { type: String, default: '' },
        robots: { type: String, default: 'index, follow' },
        priority: { type: Number, default: 0.8, min: 0.1, max: 1.0 },
        changefreq: {
            type: String,
            enum: ['daily', 'weekly', 'monthly'],
            default: 'weekly',
        },
        schemaJsonLd: { type: String, default: '' },
    },
    { timestamps: true }
);

export default mongoose.model('SeoPage', seoPageSchema);