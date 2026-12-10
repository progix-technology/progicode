import { z } from 'zod';

export const enquirySchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  course: z.string().min(1, 'Please select a course'),
  preferredBatch: z.string().optional(),
  message: z.string().max(1000).optional(),
});

export const demoBookingSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  interestedCourse: z.string().min(1, 'Please select a course'),
  qualification: z.string().min(1, 'Please select your qualification'),
  preferredDate: z.string().min(1, 'Please select a date'),
  preferredTime: z.string().min(1, 'Please select a time'),
  message: z.string().max(1000).optional(),
});

export const internshipApplicationSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  college: z.string().min(2, 'College name is required').max(200),
  qualification: z.string().min(1, 'Please select your qualification'),
  technology: z.string().min(1, 'Please select a technology'),
  duration: z.string().min(1, 'Please select duration'),
  resume: z.any().optional().nullable(),
  message: z.string().max(1000).optional(),
});

export const contactFormSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
});

export const courseEnquirySchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  course: z.string().min(1, 'Course is required'),
  preferredBatch: z.string().optional(),
  message: z.string().max(1000).optional(),
});
