import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { loginAdmin, getMe, changePassword, logoutAdmin } from '../controllers/auth.controller.js';
import { protectAdmin } from '../middlewares/auth.middleware.js';
import { validateBody } from '../middlewares/validate.middleware.js';
import { loginSchema } from '../validators/schemas.js';
import { getRateLimitStore } from '../middlewares/rate-limit-store.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  store: getRateLimitStore('auth:'),
  message: { success: false, message: 'Too many login attempts. Try again in 15 minutes.' },
});

router.post('/login', loginLimiter, validateBody(loginSchema), loginAdmin);
router.post('/logout', logoutAdmin);
router.get('/me', protectAdmin, getMe);
router.put('/change-password', protectAdmin, changePassword);

export default router;
