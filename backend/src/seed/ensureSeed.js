import AdminUser from '../models/AdminUser.js';
import Course from '../models/Course.js';
import Batch from '../models/Batch.js';
import Program from '../models/Program.js';
import Service from '../models/Service.js';
import Blog from '../models/Blog.js';
import SeoPage from '../models/SeoPage.js';
import SiteSetting from '../models/SiteSetting.js';
import Lead from '../models/Lead.js';

import { courses } from './data/courses.js';
import { batches } from './data/batches.js';
import { trainingPrograms } from './data/programs.js';
import { itServices } from './data/services.js';
import { studentProjects } from './data/projects.js';
import { testimonials } from './data/testimonials.js';
import { galleryImages } from './data/gallery.js';
import { generalFAQs } from './data/faqs.js';
import {
  heroSlides,
  marqueeUpdates,
  trainingCards,
  initialBlogs,
  defaultSeoPages,
} from './data/siteContent.js';

export async function ensureDatabaseSeeded({ forceSync = false } = {}) {
  await Lead.collection.updateMany(
    { expiresAt: { $exists: false } },
    { $set: { expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) } }
  );
  const email = (process.env.INITIAL_ADMIN_EMAIL || 'progixtechnology@gmail.com').toLowerCase();
  const password = process.env.INITIAL_ADMIN_PASSWORD?.trim();

  const admin = await AdminUser.findOne({ email });
  if (!admin) {
    if (!password) throw new Error('INITIAL_ADMIN_PASSWORD is required before creating the initial admin user');
    await AdminUser.create({ name: 'PROGIX Super Admin', email, password, role: 'super_admin' });
  } else if (forceSync) {
    if (!password) throw new Error('INITIAL_ADMIN_PASSWORD is required when forceSync is enabled');
    admin.password = password;
    admin.isActive = true;
    await admin.save();
  }

  if (forceSync || (await Course.countDocuments()) === 0) {
    for (let i = 0; i < courses.length; i++) {
      const { id: _id, ...c } = courses[i];
      await Course.findOneAndUpdate(
        { slug: c.slug },
        {
          ...c,
          order: i,
          seo: {
            metaTitle: `${c.title} in Lucknow | ProgiCode`,
            metaDescription: c.shortDescription,
            keywords: [...(c.skills || []).slice(0, 4), `${c.title} Lucknow`],
          },
        },
        { upsert: true, runValidators: true }
      );
    }
  }

  if ((await Batch.countDocuments()) === 0) {
    await Batch.insertMany(batches.map(({ id: _id, courseId: _cid, ...b }) => b));
  } else if (forceSync) {
    await Batch.updateMany(
      { location: 'PROGIX TECHNOLOGIES LLP, Gomti Nagar, Lucknow' },
      { $set: { location: 'ProgiCode Center, Gomti Nagar, Lucknow' } }
    );
  }

  if (forceSync || (await Program.countDocuments()) === 0) {
    for (let i = 0; i < trainingPrograms.length; i++) {
      const { id: _id, ...p } = trainingPrograms[i];
      await Program.findOneAndUpdate(
        { slug: p.slug },
        {
          ...p,
          order: i,
          seo: { metaTitle: `${p.title} in Lucknow | ProgiCode`, metaDescription: p.shortDescription },
        },
        { upsert: true, runValidators: true }
      );
    }
  }

  if (forceSync || (await Service.countDocuments()) === 0) {
    for (let i = 0; i < itServices.length; i++) {
      const { id: _id, ...s } = itServices[i];
      await Service.findOneAndUpdate(
        { slug: s.slug },
        {
          ...s,
          order: i,
          seo: { metaTitle: `${s.title} in Lucknow | ProgiCode & PROGIX`, metaDescription: s.shortDescription },
        },
        { upsert: true, runValidators: true }
      );
    }
  }

  if (forceSync || (await Blog.countDocuments()) === 0) {
    for (const blog of initialBlogs) {
      await Blog.findOneAndUpdate({ slug: blog.slug }, blog, { upsert: true, runValidators: true });
    }
  }

  const settingsPayload = {
    heroSlides,
    marqueeUpdates,
    trainingCards,
    projects: studentProjects,
    testimonials,
    gallery: galleryImages,
    faqs: generalFAQs.map((f) => ({ category: 'general', q: f.question || f.q, a: f.answer || f.a })),
  };

  const existingSettings = await SiteSetting.findOne({ key: 'global' });
  if (!existingSettings) {
    await SiteSetting.create({ key: 'global', ...settingsPayload });
  } else if (forceSync || !existingSettings.trainingCards?.length) {
    Object.assign(existingSettings, settingsPayload);
    await existingSettings.save();
  }

  if (forceSync || (await SeoPage.countDocuments()) === 0) {
    await SeoPage.deleteOne({ routePath: '/training/gallery' });
    for (const page of defaultSeoPages) {
      await SeoPage.findOneAndUpdate({ routePath: page.routePath }, page, { upsert: true });
    }
  }
}
