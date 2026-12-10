import mongoose from 'mongoose';
import slugify from 'slugify';
import { seoSubSchema } from './SeoSubSchema.js';

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, lowercase: true, index: true },
    shortTag: { type: String, required: true },
    shortDescription: { type: String, required: true },
    heroDescription: { type: String, required: true },
    image: { type: String, required: true },
    techStack: [{ name: String, icon: String }],
    solutions: [{ title: String, desc: String }],
    deliverables: [{ type: String }],
    faqs: [{ q: String, a: String }],
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    seo: { type: seoSubSchema, default: () => ({}) },
  },
  { timestamps: true }
);

serviceSchema.pre('validate', async function () {
  if (!this.slug && this.title) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
});

export default mongoose.model('Service', serviceSchema);
