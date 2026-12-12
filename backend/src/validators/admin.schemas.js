import { z } from 'zod';
import { canonical, httpsUrl, robotsPolicy, jsonLd } from './seo.js';

const text = (max = 10000) => z.string().max(max);
const list = z.array(z.unknown());
const seo = z.object({
  metaTitle: text(120).optional(),
  metaDescription: text(320).optional(),
  keywords: z.array(z.string().max(80)).optional(),
  canonicalUrl: canonical.optional(),
  ogImage: httpsUrl.optional(),
  robots: robotsPolicy.optional(),
  schemaJsonLd: jsonLd.optional(),
});

const common = {
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
  order: z.number().int().min(0).max(100000).optional(),
  isActive: z.boolean().optional(),
  seo: seo.optional(),
};

export const courseSchema = z.object({
  title: text(160), shortDescription: text(500), description: text(30000), thumbnail: z.string().url(),
  duration: text(100), mode: text(100).optional(), level: text(100).optional(),
  category: z.enum(['web-development', 'programming', 'mobile-development', 'data-ai', 'digital-marketing', 'designing', 'career-tracks']),
  fees: text(100).optional(), skills: z.array(z.string().max(100)).optional(), syllabus: list.optional(),
  projects: z.array(z.string().max(300)).optional(), careerPaths: z.array(z.string().max(300)).optional(),
  faqs: list.optional(), relatedCourses: z.array(z.string().max(160)).optional(), ...common,
});

export const batchSchema = z.object({
  courseSlug: text(160), courseTitle: text(160), batchName: text(160), startDate: text(50), endDate: text(50).optional(),
  duration: text(100), timing: text(100), mode: text(100).optional(), seatsTotal: z.number().int().min(1).max(100000),
  seatsAvailable: z.number().int().min(0).max(100000), trainer: text(160).optional(), location: text(300).optional(),
  fees: text(100).optional(), status: z.enum(['Upcoming', 'Ongoing', 'Filling Fast', 'Full']).optional(),
  isDemoAvailable: z.boolean().optional(), demoDate: text(50).optional(), isActive: z.boolean().optional(),
});

export const programSchema = z.object({
  title: text(160), shortDescription: text(500), description: text(30000), image: z.string().url(), duration: text(100),
  timing: text(100).optional(), mode: text(100).optional(), eligibility: list.optional(), technologies: list.optional(),
  outcomes: list.optional(), methodology: list.optional(), highlights: list.optional(), cta: text(160).optional(), ...common,
});

export const serviceSchema = z.object({
  title: text(160), shortTag: text(160), shortDescription: text(500), heroDescription: text(30000), image: z.string().url(),
  techStack: list.optional(), solutions: list.optional(), deliverables: list.optional(), faqs: list.optional(), ...common,
});

export const blogSchema = z.object({
  title: text(200), category: text(120).optional(), author: text(120).optional(), readTime: text(50).optional(),
  coverImage: z.string().url(), excerpt: text(1000), content: text(50000), tags: z.array(z.string().max(80)).optional(), ...common,
});

export const siteSettingsSchema = z.object({
  companyInfo: z.record(z.string(), z.unknown()).optional(), heroSlides: list.optional(), marqueeUpdates: list.optional(),
  trainingCards: list.optional(), projects: list.optional(), testimonials: list.optional(), gallery: list.optional(),
  faqs: list.optional(), blogs: list.optional(), socialLinks: z.record(z.string(), httpsUrl).optional(),
}).strict();

export const leadUpdateSchema = z.object({
  status: z.enum(['New', 'Contacted', 'Demo Scheduled', 'Enrolled', 'Closed']),
  adminNotes: z.string().max(5000).optional().default(''),
}).strict();

export const adminListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(100000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
}).passthrough();

export const courseUpdateSchema = courseSchema.partial();
export const batchUpdateSchema = batchSchema.partial();
export const programUpdateSchema = programSchema.partial();
export const serviceUpdateSchema = serviceSchema.partial();
export const blogUpdateSchema = blogSchema.partial();
