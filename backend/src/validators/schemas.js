import { z } from 'zod';
import { canonical, httpsUrl, robotsPolicy, jsonLd, pagePath } from './seo.js';

export const loginSchema = z.object({
    email: z.string().email('Valid email required'),
    password: z.string().min(6, 'Password required'),
});

export const publicLeadSchema = z
    .object({
        name: z.string().min(2).max(100).optional(),
        fullName: z.string().min(2).max(100).optional(),
        email: z.string().email().optional().or(z.literal('')),
        phone: z.string().regex(/^[6-9]\d{9}$/).optional(),
        mobile: z.string().regex(/^[6-9]\d{9}$/).optional(),
        city: z.string().max(100).optional(),
        trainingMode: z.string().max(120).optional(),
        course: z.string().optional(),
        interestedCourse: z.string().optional(),
        technology: z.string().optional(),
        preferredBatch: z.string().optional(),
        preferredDate: z.string().optional(),
        preferredTime: z.string().optional(),
        college: z.string().optional(),
        qualification: z.string().optional(),
        duration: z.string().optional(),
        subject: z.string().optional(),
        message: z.string().max(2000).optional(),
        resume: z.never().optional(),
        resumeUrl: z.never().optional(),
        resumeId: z.string().uuid().optional(),
    })
    .refine((d) => Boolean(d.name || d.fullName), {
        message: 'Name is required',
        path: ['fullName'],
    })
    .refine((d) => Boolean(d.phone || d.mobile), {
        message: 'Valid 10-digit mobile number is required',
        path: ['mobile'],
    });

export const seoPageSchema = z.object({
    routePath: z.string().max(2048).regex(pagePath, 'Expected a local page path'),
    pageName: z.string().min(2),
    metaTitle: z.string().min(5).max(120),
    metaDescription: z.string().min(10).max(320),
    keywords: z.array(z.string()).optional().default([]),
    canonicalUrl: canonical.optional().default(''),
    ogImage: httpsUrl.optional().default(''),
    robots: robotsPolicy.optional().default('index, follow'),
    priority: z.number().min(0.1).max(1.0).optional().default(0.8),
    changefreq: z.enum(['daily', 'weekly', 'monthly']).optional().default('weekly'),
    schemaJsonLd: jsonLd.optional().default(''),
});
