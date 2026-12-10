import jwt from 'jsonwebtoken';
import AdminUser from '../models/AdminUser.js';

const AUTH_COOKIE = 'progix_admin_session';

function cookieOptions() {
  const production = process.env.NODE_ENV === 'production';
  return `Path=/; HttpOnly; SameSite=${production ? 'None' : 'Lax'}${production ? '; Secure' : ''}`;
}

function setAuthCookie(res, token) {
  res.setHeader('Set-Cookie', `${AUTH_COOKIE}=${encodeURIComponent(token)}; ${cookieOptions()}`);
}

export function clearAuthCookie(res) {
  res.setHeader('Set-Cookie', `${AUTH_COOKIE}=; ${cookieOptions()}; Max-Age=0`);
}

function signToken(id, role, tokenVersion) {
  return jwt.sign({ id, role, tokenVersion }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

export async function loginAdmin(req, res, next) {
  try {
    const { email, password } = req.body;
    const admin = await AdminUser.findOne({ email }).select('+password');

    if (!admin || !admin.isActive || !(await admin.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    admin.lastLoginAt = new Date();
    await admin.save({ validateBeforeSave: false });

    const token = signToken(admin._id, admin.role, admin.tokenVersion || 0);
    setAuthCookie(res, token);
    res.json({
      success: true,
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req, res) {
  res.json({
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
    const admin = await AdminUser.findById(req.admin._id).select('+password');
    if (!(await admin.comparePassword(currentPassword))) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    }
    admin.password = newPassword;
    admin.tokenVersion = (admin.tokenVersion || 0) + 1;
    await admin.save();
    clearAuthCookie(res);
    res.json({ success: true, requiresLogin: true, message: 'Password updated. Please log in again.' });
  } catch (err) {
    next(err);
  }
}

export function logoutAdmin(_req, res) {
  clearAuthCookie(res);
  res.json({ success: true, message: 'Logged out successfully' });
}
