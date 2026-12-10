import mongoose from 'mongoose';
import slugify from 'slugify';
import { seoSubSchema } from './SeoSubSchema.js';

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, lowercase: true, index: true },
    category: { type: String, default: 'AI & Software Engineering', trim: true },
    author: { type: String, default: 'PROGIX Team', trim: true },
    readTime: { type: String, default: '5 min read', trim: true },
    coverImage: { type: String, required: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    tags: [{ type: String, trim: true }],
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    seo: { type: seoSubSchema, default: () => ({}) },
  },
  { timestamps: true, collection: 'blogs' }
);

blogSchema.pre('validate', async function () {
  if (!this.slug && this.title) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
});

export default mongoose.model('Blog', blogSchema);
