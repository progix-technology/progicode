import Course from '../models/Course.js';
import Batch from '../models/Batch.js';
import Program from '../models/Program.js';
import Service from '../models/Service.js';
import Blog from '../models/Blog.js';
import SeoPage from '../models/SeoPage.js';
import Lead from '../models/Lead.js';
import SiteSetting from '../models/SiteSetting.js';
import { safeSeo } from '../validators/seo.js';

function publicItem(document) {
  const item = document.toObject();
  if (item.seo) item.seo = safeSeo(item.seo);
  return item;
}

export function createCrudController(Model, lookupField = 'slug') {
  return {
    listPublic: async (req, res, next) => {
      try {
        const filter = { isActive: true };
        if (req.query.category) filter.category = req.query.category;
        if (req.query.courseSlug) filter.courseSlug = req.query.courseSlug;
        const items = await Model.find(filter).sort({ order: 1, createdAt: -1 });
        res.json({ success: true, data: items.map(publicItem) });
      } catch (err) {
        next(err);
      }
    },

    getOnePublic: async (req, res, next) => {
      try {
        const param = req.params.slugOrId;
        const query =
          lookupField === 'slug'
            ? { slug: param, isActive: true }
            : { _id: param, isActive: true };
        const item = await Model.findOne(query);
        if (!item) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, data: publicItem(item) });
      } catch (err) {
        next(err);
      }
    },

    listAdmin: async (req, res, next) => {
      try {
        const page = Math.max(Number(req.query.page) || 1, 1);
        const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 100);
        const [items, total] = await Promise.all([
          Model.find().sort({ order: 1, createdAt: -1 }).skip((page - 1) * limit).limit(limit),
          Model.countDocuments(),
        ]);
        res.json({ success: true, data: items, meta: { page, limit, total, pages: Math.ceil(total / limit) } });
      } catch (err) {
        next(err);
      }
    },

    create: async (req, res, next) => {
      try {
        const created = await Model.create(req.body);
        res.status(201).json({ success: true, data: created });
      } catch (err) {
        next(err);
      }
    },

    update: async (req, res, next) => {
      try {
        const updated = await Model.findByIdAndUpdate(req.params.id, req.body, {
          new: true,
          runValidators: true,
        });
        if (!updated) return res.status(404).json({ success: false, message: 'Item not found' });
        res.json({ success: true, data: updated });
      } catch (err) {
        next(err);
      }
    },

    remove: async (req, res, next) => {
      try {
        const deleted = await Model.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ success: false, message: 'Item not found' });
        res.json({ success: true, message: 'Deleted successfully' });
      } catch (err) {
        next(err);
      }
    },
  };
}

export async function getSiteSettings(_req, res, next) {
  try {
    let settings = await SiteSetting.findOne({ key: 'global' });
    if (!settings) {
      settings = await SiteSetting.create({ key: 'global' });
    }
    res.json({ success: true, data: settings });
  } catch (err) {
    next(err);
  }
}

export async function updateSiteSettings(req, res, next) {
  try {
    const settings = await SiteSetting.findOneAndUpdate(
      { key: 'global' },
      { $set: req.body },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, data: settings });
  } catch (err) {
    next(err);
  }
}

export async function getDashboardStats(_req, res, next) {
  try {
    const [courses, batches, programs, services, blogs, seoPages, totalLeads, newLeads] =
      await Promise.all([
        Course.countDocuments(),
        Batch.countDocuments(),
        Program.countDocuments(),
        Service.countDocuments(),
        Blog.countDocuments(),
        SeoPage.countDocuments(),
        Lead.countDocuments(),
        Lead.countDocuments({ status: 'New' }),
      ]);

    res.json({
      success: true,
      data: { courses, batches, programs, services, blogs, seoPages, totalLeads, newLeads },
    });
  } catch (err) {
    next(err);
  }
}
