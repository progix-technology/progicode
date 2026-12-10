import { z } from 'zod';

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
        resume: z.string().nullable().optional(),
        resumeUrl: z.string().optional(),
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
    routePath: z.string().startsWith('/', 'Route path must start with /'),
    pageName: z.string().min(2),
    metaTitle: z.string().min(5).max(120),
    metaDescription: z.string().min(10).max(320),
    keywords: z.array(z.string()).optional().default([]),
    canonicalUrl: z.string().optional().default(''),
    ogImage: z.string().optional().default(''),
    robots: z.string().optional().default('index, follow'),
    priority: z.number().min(0.1).max(1.0).optional().default(0.8),
    changefreq: z.enum(['daily', 'weekly', 'monthly']).optional().default('weekly'),
    schemaJsonLd: z.string().optional().default(''),
});
