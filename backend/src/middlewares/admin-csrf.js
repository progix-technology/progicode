import { createHmac, timingSafeEqual } from 'node:crypto';

export function csrfTokenFor(session) {
  return createHmac('sha256', process.env.JWT_SECRET).update('admin-csrf:' + session).digest('hex');
}

export function adminBrowserPolicy(req, res, next) {
  res.set('Cache-Control', 'no-store');
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  // Explicit bearer clients authenticate without browser-managed cookies.
  if (req.headers.authorization?.startsWith('Bearer ') && !req.headers.cookie && req.baseUrl === '/api/admin') return next();

  const configured = process.env.FRONTEND_URL || (process.env.NODE_ENV === 'production' ? '' : 'http://localhost:5173');
  const origins = configured.split(',').map(value => value.trim().replace(/\/$/, '')).filter(Boolean);
  let origin = req.get('Origin');
  if (origin === undefined && req.get('Referer')) {
    try { origin = new URL(req.get('Referer')).origin; } catch { /* Reject malformed referers below. */ }
  }
  const deny = () => res.status(403).json({ success: false, message: 'Admin request verification failed' });
  if (!origins.includes(origin)) return deny();
  // Login has no authenticated session yet. Require a non-simple browser request.
  if (req.baseUrl === '/api/auth' && /^\/login\/?$/i.test(req.path)) {
    return req.get('X-Admin-Login') === '1' ? next() : deny();
  }
  const session = req.headers.cookie?.split(';').map(value => value.trim())
    .find(value => value.startsWith('progix_admin_session='))?.slice('progix_admin_session='.length);
  const supplied = req.get('X-CSRF-Token') || '';
  if (!session || !/^[a-f0-9]{64}$/.test(supplied)) return deny();
  return timingSafeEqual(Buffer.from(supplied), Buffer.from(csrfTokenFor(session))) ? next() : deny();
}
