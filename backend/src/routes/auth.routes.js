import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { loginAdmin, getMe, changePassword, logoutAdmin } from '../controllers/auth.controller.js';
import { protectAdmin } from '../middlewares/auth.middleware.js';
import { validateBody } from '../middlewares/validate.middleware.js';
import { loginSchema } from '../validators/schemas.js';
import { z } from 'zod';
import mongoose from 'mongoose';
import { Session, LoginEvent } from '../models/AdminSecurity.js';
import { getRateLimitStore } from '../middlewares/rate-limit-store.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  store: getRateLimitStore('auth:'),
  message: { success: false, message: 'Too many login attempts. Try again in 15 minutes.' },
});

const verification = z.object({ challenge: z.string().uuid(), code: z.string().regex(/^\d{6}$/) }).strict();
router.post('/login', loginLimiter, validateBody(z.union([loginSchema, verification])), loginAdmin);
router.post('/logout', protectAdmin, logoutAdmin);
router.get('/sessions', protectAdmin, async (req, res) => {
  const where = { adminId: req.admin._id };
  const [sessions, events] = await Promise.all([
    Session.find({ ...where, version: req.admin.tokenVersion || 0, expiresAt: mongoose.trusted({ $gt: new Date() }) }).sort('-createdAt').lean(),
    LoginEvent.find(where).sort('-createdAt').limit(20).lean(),
  ]);
  res.json({ sessions, events, current: req.sessionId });
});
router.delete('/sessions/:id', protectAdmin, async (req, res) => {
  if (!/^[a-f\d]{24}$/i.test(req.params.id)) return res.sendStatus(400);
  const result = await Session.deleteOne({ _id: req.params.id, adminId: req.admin._id });
  if (!result.deletedCount) return res.sendStatus(404);
  res.json({ success: true });
});
router.get('/me', protectAdmin, getMe);
router.put('/change-password', protectAdmin, changePassword);

export default router;
