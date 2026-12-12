import jwt from 'jsonwebtoken';
import { randomInt, randomUUID, createHmac } from 'node:crypto';
import mongoose from 'mongoose';
import { LoginEvent, Session } from '../models/AdminSecurity.js';
import { sendAdminMail } from '../utils/mailer.js';
import AdminUser from '../models/AdminUser.js';
import { csrfTokenFor } from '../middlewares/admin-csrf.js';

const AUTH_COOKIE = 'progix_admin_session';

function cookieOptions() {
  const production = process.env.NODE_ENV === 'production';
  return `Path=/; HttpOnly; SameSite=Strict${production ? '; Secure' : ''}`;
}

function setAuthCookie(res, token) {
  res.setHeader('Set-Cookie', `${AUTH_COOKIE}=${encodeURIComponent(token)}; ${cookieOptions()}`);
}

export function clearAuthCookie(res) {
  res.setHeader('Set-Cookie', `${AUTH_COOKIE}=; ${cookieOptions()}; Max-Age=0`);
}

function signToken(id, role, tokenVersion, sid) {
  return jwt.sign({ id, role, tokenVersion, sid }, process.env.JWT_SECRET, {
    issuer: 'progicode-api', audience: 'progicode-admin', algorithm: 'HS256',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

const context = req => ({ ip: req.ip, agent: (req.get('user-agent') || '').slice(0, 256) });
const digest = (challenge, code) => createHmac('sha256', process.env.JWT_SECRET).update(challenge + ':' + code).digest('hex');
const unlocked = () => ({ $or: [{ lockedUntil: null }, { lockedUntil: mongoose.trusted({ $lte: new Date() }) }] });

async function failed(admin, req, event, challenge) {
  const filter = { _id: admin._id, ...unlocked(), ...(challenge ? { challenge } : {}) };
  const count = { $add: [{ $ifNull: ['$failures', 0] }, 1] };
  const updated = await AdminUser.findOneAndUpdate(filter, [
    { $set: { failures: count } },
    { $set: {
      lockedUntil: { $cond: [{ $gte: ['$failures', 5] }, new Date(Date.now() + 900000), null] },
      failures: { $cond: [{ $gte: ['$failures', 5] }, 0, '$failures'] },
    } },
  ], { new: true, updatePipeline: true }).select('+lockedUntil');
  await LoginEvent.create({ adminId: admin._id, event, ...context(req) });
  if (updated?.lockedUntil) {
    await sendAdminMail(admin.email, 'ProgiCode admin account temporarily locked', 'Repeated failed sign-in attempts locked your account for 15 minutes.')
      .catch(() => console.warn('Admin lockout alert delivery failed'));
  }
}

export async function loginAdmin(req, res, next) {
  try {
    const { email, password } = req.body;
    const reject = () => res.status(401).json({ success: false, message: 'Sign-in failed or temporarily locked' });
    if (req.body.challenge) {
      const { challenge, code } = req.body;
      const filter = { challenge, isActive: true, otpExpiry: mongoose.trusted({ $gt: new Date() }), ...unlocked() };
      const admin = await AdminUser.findOneAndUpdate({ ...filter, otpHash: digest(challenge, code) }, {
        $unset: { challenge: 1, otpHash: 1, otpExpiry: 1 }, $set: { failures: 0, lastLoginAt: new Date() },
      }, { new: true }).select('+tokenVersion');
      if (!admin) {
        const pending = await AdminUser.findOne(filter);
        if (pending) await failed(pending, req, 'incorrect-code', challenge);
        return reject();
      }
      return await completeLogin(admin, req, res);
    }
    const admin = await AdminUser.findOne({ email, isActive: true, ...unlocked() }).select('+password +tokenVersion');

    if (!admin || !admin.isActive || !(await admin.comparePassword(password))) {
      if (admin) await failed(admin, req, 'incorrect-password');
      else await LoginEvent.create({ event: 'rejected-login', ...context(req) });
      return reject();
    }

    const challenge = randomUUID();
    const code = String(randomInt(1000000)).padStart(6, '0');
    const changed = await AdminUser.updateOne({ _id: admin._id, password: admin.password, isActive: true, ...unlocked() }, {
      $set: { challenge, otpHash: digest(challenge, code), otpExpiry: new Date(Date.now() + 300000) },
    });
    if (!changed.matchedCount) return reject();
    try {
      await sendAdminMail(admin.email, 'ProgiCode admin sign-in code', 'Your code is ' + code + '. It expires in 5 minutes. If you did not request it, change your password.');
    } catch {
      await AdminUser.updateOne({ _id: admin._id, challenge }, { $unset: { challenge: 1, otpHash: 1, otpExpiry: 1 } });
      return res.status(503).json({ success: false, message: 'Sign-in email unavailable. Try again later.' });
    }
    return res.json({ success: true, challenge });
  } catch (err) { next(err); }
}

async function completeLogin(admin, req, res) {
    const sid = new mongoose.Types.ObjectId();
    const token = signToken(admin._id, admin.role, admin.tokenVersion || 0, sid);
    const client = context(req);
    const known = await LoginEvent.exists({ adminId: admin._id, event: 'login', ...client });
    await LoginEvent.create({ adminId: admin._id, event: 'login', ...client });
    await Session.create({ _id: sid, adminId: admin._id, ...client, version: admin.tokenVersion || 0, expiresAt: new Date(jwt.decode(token).exp * 1000) });
    if (!known) await sendAdminMail(admin.email, 'New ProgiCode admin sign-in', 'A sign-in was verified from IP ' + client.ip + '. Review active sessions in your dashboard.')
      .catch(() => console.warn('Admin sign-in alert delivery failed'));
    setAuthCookie(res, token);
    res.json({
      csrfToken: csrfTokenFor(token),
      success: true,
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
}

export async function getMe(req, res) {
  res.json({
    csrfToken: csrfTokenFor(req.adminSession),
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
    },
  });
}

export async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!newPassword || newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 8 characters',
      });
    }
    const admin = await AdminUser.findById(req.admin._id).select('+password +tokenVersion');
    if (!(await admin.comparePassword(currentPassword))) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    }
    admin.password = newPassword;
    admin.challenge = admin.otpHash = admin.otpExpiry = undefined;
    admin.markModified('challenge');
    admin.markModified('otpHash');
    admin.markModified('otpExpiry');
    admin.tokenVersion = (admin.tokenVersion || 0) + 1;
    await admin.save();
    clearAuthCookie(res);
    res.json({ success: true, requiresLogin: true, message: 'Password updated. Please log in again.' });
  } catch (err) {
    next(err);
  }
}

export async function logoutAdmin(req, res) {
  await Session.deleteOne({ _id: req.sessionId, adminId: req.admin._id });
  clearAuthCookie(res);
  res.json({ success: true, message: 'Logged out successfully' });
}
