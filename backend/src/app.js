import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { uploadDir } from './middlewares/upload.middleware.js';
import { sanitizeNoSql } from './middlewares/sanitize.middleware.js';

import authRoutes from './routes/auth.routes.js';
import publicRoutes from './routes/public.routes.js';
import adminRoutes from './routes/admin.routes.js';
import seoRoutes from './routes/seo.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { getRateLimitStore } from './middlewares/rate-limit-store.js';
import { isDatabaseReady } from './config/db.js';
import { adminBrowserPolicy } from './middlewares/admin-csrf.js';

const app = express();

// Trust Render / reverse-proxy headers so rate limiting & req.protocol work accurately
app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  })
);

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim().replace(/\/$/, ''))
  .filter(Boolean);

// Vercel creates preview/project URLs such as
// progicode-<deployment>-progix-technologys-projects.vercel.app. Keep the
// production allow-list strict while allowing only this project's Vercel URLs.
const isProgicodeVercelOrigin = (origin) =>
  /^https:\/\/progicode(?:-[a-z0-9-]+-progix-technologys-projects)?\.vercel\.app$/i.test(origin);

app.use(['/api/admin', '/api/auth'], adminBrowserPolicy);
// These published catalog reads contain no account or session data.
const publicCatalogPaths = new Set(['/api/catalog-menu', '/api/courses', '/api/programs']);
const publicCatalogCors = cors({ origin: '*' });
const credentialedCors = cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      const normalized = origin.replace(/\/$/, '');
      if (allowedOrigins.includes(normalized) || isProgicodeVercelOrigin(normalized)) return cb(null, true);
      return cb(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  });
app.use((req, res, next) => {
  const policy = req.method === 'GET' && publicCatalogPaths.has(req.path) ? publicCatalogCors : credentialedCors;
  return policy(req, res, next);
});

app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 400,
    standardHeaders: true,
    legacyHeaders: false,
    store: getRateLimitStore('api:'),
  })
);

app.use(express.json({ limit: '4mb' }));
app.use(express.urlencoded({ extended: true, limit: '4mb' }));
app.use(sanitizeNoSql);

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

app.use('/uploads', express.static(uploadDir));

app.use('/', seoRoutes);

app.get('/api/live', (_req, res) => {
  res.json({ success: true, service: 'PROGIX TECHNOLOGIES LLP CMS API' });
});

app.get('/api/health', (_req, res) => {
  if (!isDatabaseReady()) {
    return res.status(503).json({ success: false, message: 'Database unavailable' });
  }
  res.json({
    success: true,
    service: 'PROGIX TECHNOLOGIES LLP CMS API',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api', (_req, res, next) => isDatabaseReady()
  ? next()
  : res.status(503).set('Retry-After', '5').json({ success: false, message: 'Database temporarily unavailable' }));
app.use('/api/auth', authRoutes);
app.use('/api', publicRoutes);
app.use('/api/admin', adminRoutes);

app.use(errorHandler);

export default app;
