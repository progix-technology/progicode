import nodemailer from 'nodemailer';
import { refreshEnv } from '../config/cloudinary.js';

const TYPE_LABELS = {
  enquiry: 'New Student Course Enquiry',
  demo: 'Free Offline Demo Class Booking',
  apprenticeship: 'Training / Apprenticeship Application',
  contact: 'Website Contact / IT Service Enquiry',
};

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function isSmtpConfigured() {
  refreshEnv();
  return Boolean(process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim());
}

function createTransporter() {
  refreshEnv();
  const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER.trim(),
      pass: process.env.SMTP_PASS.replace(/\s+/g, ''),
    },
  });
}

export async function sendAdminMail(to, subject, text) {
  if (!isSmtpConfigured()) throw new Error('Admin email delivery unavailable');
  await createTransporter().sendMail({ from: process.env.SMTP_USER, to, subject, text });
}

export async function sendApplicationReceipt(email) {
  if (!isSmtpConfigured()) throw new Error('SMTP unavailable');
  await createTransporter().sendMail({
    from: `"ProgiCode Training" <${process.env.SMTP_USER.trim()}>`,
    to: email,
    subject: 'Your ProgiCode training application was submitted successfully',
    text: 'Thank you for applying to ProgiCode. Your training application has been submitted successfully. One of our executives will call or message you shortly.',
  });
}

export async function sendLeadNotificationEmail(lead) {
  refreshEnv();
  if (!isSmtpConfigured()) {
    return { skipped: true, reason: 'SMTP_USER or SMTP_PASS not set in backend/.env' };
  }

  const toEmail = (
    process.env.LEAD_NOTIFY_EMAIL ||
    process.env.SMTP_USER ||
    'progixtechnology@gmail.com'
  ).trim();

  const label = TYPE_LABELS[lead.type] || 'New Website Lead';
  const cleanPhone = String(lead.phone || '').replace(/\D/g, '');
  const waPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

  const rows = [
    ['Lead Type', label],
    ['Full Name', lead.name],
    ['Mobile Number', lead.phone],
    ['Email Address', lead.email],
    ['City', lead.city],
    ['Course / Technology', lead.course],
    ['Subject', lead.subject],
    ['Training Mode', lead.trainingMode],
    ['Duration / Track', lead.duration],
    ['Preferred Batch', lead.preferredBatch],
    ['Preferred Date & Time', [lead.preferredDate, lead.preferredTime].filter(Boolean).join(' • ')],
    ['College / Qualification', [lead.qualification, lead.college].filter(Boolean).join(' — ')],
    ['Message', lead.message],
    ['Submitted At (IST)', new Date(lead.createdAt || Date.now()).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })],
  ].filter(([, val]) => Boolean(val && String(val).trim()));

  const rowsHtml = rows
    .map(
      ([k, v]) => `
      <tr>
        <td style="padding:9px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#475569;width:180px;font-size:13px;">${escapeHtml(k)}</td>
        <td style="padding:9px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:13px;">${escapeHtml(v)}</td>
      </tr>`
    )
    .join('');

  const resumeHtml = lead.resumeId
    ? '<p>A resume is available in the admin dashboard.</p>'
    : '';

  const html = `
  <div style="font-family:Inter,Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;background:#ffffff;">
    <div style="background:#071a30;padding:18px 22px;color:#ffffff;">
      <div style="font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#93c5fd;font-weight:600;">ProgiCode • PROGIX TECHNOLOGIES LLP</div>
      <h2 style="margin:4px 0 0;font-size:18px;font-weight:600;">${escapeHtml(label)}</h2>
    </div>
    <div style="padding:20px 22px;">
      <table style="width:100%;border-collapse:collapse;">${rowsHtml}</table>
      ${resumeHtml}
      <div style="margin-top:20px;display:flex;gap:10px;">
        <a href="tel:${escapeHtml(lead.phone)}" style="display:inline-block;padding:9px 16px;background:#1d4ed8;color:#ffffff;text-decoration:none;border-radius:8px;font-size:12px;font-weight:600;margin-right:8px;">Call ${escapeHtml(lead.phone)}</a>
        ${
          waPhone
            ? `<a href="https://wa.me/${escapeHtml(waPhone)}" style="display:inline-block;padding:9px 16px;background:#16a34a;color:#ffffff;text-decoration:none;border-radius:8px;font-size:12px;font-weight:600;">Reply on WhatsApp</a>`
            : ''
        }
      </div>
    </div>
  </div>`;

  const transporter = createTransporter();
  const info = await transporter.sendMail({
    from: `"ProgiCode Lead Alert" <${process.env.SMTP_USER.trim()}>`,
    to: toEmail,
    ...(lead.email ? { replyTo: lead.email } : {}),
    subject: `[ProgiCode Lead] ${label} — ${lead.name} (${lead.phone})`,
    html,
  });

  return { sent: true, messageId: info.messageId, to: toEmail };
}
