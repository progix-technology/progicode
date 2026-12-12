import Lead from '../models/Lead.js';
import mongoose from 'mongoose';
import { isSmtpConfigured, sendLeadNotificationEmail, sendApplicationReceipt } from '../utils/mailer.js';
import AuditLog from '../models/AuditLog.js';
import ResumeUpload from '../models/ResumeUpload.js';
import { getCloudinary } from '../config/cloudinary.js';
import { Readable } from 'node:stream';
import { streamResume } from '../utils/resumeStorage.js';

export function submitLeadByType(type) {
  return async (req, res, next) => {
    try {
      const b = req.body;
      if (b.resumeId) {
        const linked = type === 'apprenticeship' && await ResumeUpload.updateOne(
          { _id: b.resumeId, expiresAt: mongoose.trusted({ $gt: new Date() }) },
          { $max: { expiresAt: new Date(Date.now() + 366 * 86400000) } }
        );
        if (!linked?.matchedCount) {
          return res.status(400).json({ success: false, message: 'Invalid or expired resume upload' });
        }
      }
      const lead = await Lead.create({
        type,
        name: b.name || b.fullName,
        email: b.email || '',
        phone: b.phone || b.mobile,
        city: b.city || '',
        trainingMode: b.trainingMode || '',
        course: b.course || b.interestedCourse || b.technology || '',
        preferredBatch: b.preferredBatch || '',
        preferredDate: b.preferredDate || '',
        preferredTime: b.preferredTime || '',
        college: b.college || '',
        qualification: b.qualification || '',
        duration: b.duration || '',
        subject: b.subject || '',
        message: b.message || '',
        resumeId: b.resumeId,
        ipAddress: req.ip || '',
      });
      // Non-blocking instant email alert to admin inbox
      if (type === 'apprenticeship' && lead.email) {
        sendApplicationReceipt(lead.email).catch(() =>
          console.warn('Application confirmation email failed for lead', lead._id)
        );
      }
      sendLeadNotificationEmail(lead).catch((err) =>
        console.warn('[Lead Email Alert]:', err.message)
      );

      res.status(201).json({
        success: true,
        message: 'Submitted successfully',
        data: { id: lead._id },
      });
    } catch (err) {
      if (err.code === 11000 && err.keyPattern?.resumeId) {
        return res.status(409).json({ success: false, message: 'Resume already submitted' });
      }
      next(err);
    }
  };
}

export async function downloadLeadResume(req, res, next) {
  try {
    const lead = /^[a-f\d]{24}$/i.test(req.params.id) && await Lead.findById(req.params.id).select('resumeId').lean();
    const file = lead?.resumeId && await ResumeUpload.findById(lead.resumeId).select('+localBytes');
    if (!file) return res.sendStatus(404);
    const pdf = file.resourceType === 'raw';
    res.set('Cache-Control', 'private, no-store');
    const filename = pdf ? 'resume.pdf' : 'resume.webp';
    const disposition = req.query.preview === '1' ? 'inline' : 'attachment';
    res.type(pdf ? 'application/pdf' : 'image/webp');
    res.set('Content-Disposition', `${disposition}; filename="${filename}"`);
    res.set('X-Content-Type-Options', 'nosniff');
    if (file.localBytes) {
      await streamResume(Readable.from([file.localBytes]), file.encoding, res);
      return;
    }
    const url = new URL(getCloudinary().url(file.publicId, {
      resource_type: file.resourceType, type: 'authenticated', sign_url: true, secure: true,
    }));
    if (url.origin !== 'https://res.cloudinary.com' || url.username || url.password) return res.sendStatus(502);
    const upstream = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(30000) });
    if (!upstream.ok || !upstream.body) return res.sendStatus(502);
    await streamResume(Readable.fromWeb(upstream.body), file.encoding, res);
  } catch (err) {
    next(err);
  }
}

export async function listLeadsAdmin(req, res, next) {
  try {
    const filter = {};
    if (req.query.type) filter.type = req.query.type;
    if (req.query.status) filter.status = req.query.status;
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 100);
    const [leads, total] = await Promise.all([
      Lead.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Lead.countDocuments(filter),
    ]);
    await AuditLog.create({ adminId: req.admin._id, action: 'list', resource: 'leads', ipAddress: req.ip });
    res.json({ success: true, data: leads, meta: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (err) {
    next(err);
  }
}

function csvCell(value) {
  return `"${String(value ?? '').replaceAll('"', '""').replace(/[\r\n]+/g, ' ')}"`;
}

export async function exportLeadsAdmin(req, res, next) {
  try {
    const filter = {};
    if (req.query.type) filter.type = req.query.type;
    if (req.query.status) filter.status = req.query.status;
    const leads = await Lead.find(filter).sort({ createdAt: -1 }).lean();
    const headers = ['createdAt', 'type', 'name', 'email', 'phone', 'city', 'course', 'status', 'message'];
    const rows = leads.map((lead) => headers.map((key) => csvCell(lead[key])).join(','));
    await AuditLog.create({ adminId: req.admin._id, action: 'export', resource: 'leads', ipAddress: req.ip });
    res
      .type('text/csv')
      .set('Content-Disposition', 'attachment; filename="leads-export.csv"')
      .send([headers.join(','), ...rows].join('\n'));
  } catch (err) {
    next(err);
  }
}

export async function updateLeadAdmin(req, res, next) {
  try {
    const { status, adminNotes } = req.body;
    const updated = await Lead.findByIdAndUpdate(
      req.params.id,
      { status, adminNotes },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ success: false, message: 'Lead not found' });
    await AuditLog.create({ adminId: req.admin._id, action: 'update', resource: 'lead', resourceId: updated._id, ipAddress: req.ip });
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
}

export async function deleteLeadAdmin(req, res, next) {
  try {
    const deleted = await Lead.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Lead not found' });
    await AuditLog.create({ adminId: req.admin._id, action: 'delete', resource: 'lead', resourceId: deleted._id, ipAddress: req.ip });
    res.json({ success: true, message: 'Lead deleted' });
  } catch (err) {
    next(err);
  }
}

export async function testLeadEmailAdmin(_req, res, next) {
  try {
    if (!isSmtpConfigured()) {
      return res.status(400).json({
        success: false,
        message:
          'SMTP_PASS missing in backend/.env — paste your 16-digit Gmail App Password in SMTP_PASS.',
      });
    }

    const result = await sendLeadNotificationEmail({
      type: 'enquiry',
      name: 'Test Student (PROGIX Admin Check)',
      phone: '+91 89532 08952',
      email: 'info@progixtechnology.com',
      city: 'Lucknow',
      trainingMode: 'Offline Classroom',
      course: 'MERN Stack Development',
      message: 'This is a test lead alert verifying instant Gmail SMTP notifications.',
    });

    res.json({
      success: true,
      message: `Test lead email sent to ${result.to}!`,
    });
  } catch (err) {
    next(err);
  }
}
