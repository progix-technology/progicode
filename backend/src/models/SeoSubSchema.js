import mongoose from 'mongoose';

export const seoSubSchema = new mongoose.Schema(
    {
        metaTitle: { type: String, trim: true, default: '' },
        metaDescription: { type: String, trim: true, default: '' },
        keywords: [{ type: String, trim: true }],
        canonicalUrl: { type: String, trim: true, default: '' },
        ogImage: { type: String, trim: true, default: '' },
        robots: { type: String, default: 'index, follow' },
        schemaJsonLd: { type: String, default: '' },
    },
    { _id: false }
);