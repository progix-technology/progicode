import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import Course from '../models/Course.js';
import Batch from '../models/Batch.js';
import Program from '../models/Program.js';
import Service from '../models/Service.js';
import Blog from '../models/Blog.js';
import { createCrudController, getSiteSettings } from '../controllers/cms.controller.js';
import { submitLeadByType } from '../controllers/lead.controller.js';
import { handleResumeUpload } from '../controllers/upload.controller.js';
import { upload } from '../middlewares/upload.middleware.js';
import { validateBody } from '../middlewares/validate.middleware.js';
import { publicLeadSchema } from '../validators/schemas.js';
import { getSeoForRoute } from '../controllers/seo.controller.js';
import { getRateLimitStore } from '../middlewares/rate-limit-store.js';

const router = Router();

const courseCtrl = createCrudController(Course, 'slug');
const batchCtrl = createCrudController(Batch, 'id');
const programCtrl = createCrudController(Program, 'slug');
const serviceCtrl = createCrudController(Service, 'slug');
const blogCtrl = createCrudController(Blog, 'slug');

const formLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 20,
  store: getRateLimitStore('forms:'),
  message: { success: false, message: 'Too many submissions. Please try again shortly.' },
});

router.get('/site-settings', getSiteSettings);
router.get('/seo', getSeoForRoute);

let menu;
let freshUntil = 0;
let pendingMenu;
router.get('/catalog-menu', async (_req, res) => {
  if (Date.now() >= freshUntil) {
    const fields = 'title slug category duration shortDescription -_id';
    const read = Model => Model.find({ isActive: true }).sort({ order: 1, createdAt: -1 }).select(fields).lean();
    pendingMenu ??= Promise.all([read(Course), read(Program)])
      .then(([courses, programs]) => {
        menu = { courses, programs };
        freshUntil = Date.now() + 30000;
      })
      .finally(() => { pendingMenu = undefined; });
    await pendingMenu;
  }
  res.set('Cache-Control', 'public, max-age=30, s-maxage=60, stale-while-revalidate=120')
    .json({ success: true, data: menu });
});

router.get('/courses', courseCtrl.listPublic);
router.get('/courses/:slugOrId', courseCtrl.getOnePublic);

router.get('/batches', batchCtrl.listPublic);
router.get('/batches/:slugOrId', batchCtrl.getOnePublic);

router.get('/programs', programCtrl.listPublic);
router.get('/programs/:slugOrId', programCtrl.getOnePublic);

router.get('/services', serviceCtrl.listPublic);
router.get('/services/:slugOrId', serviceCtrl.getOnePublic);

router.get('/blogs', blogCtrl.listPublic);
router.get('/blogs/:slugOrId', blogCtrl.getOnePublic);

router.post('/enquiries', formLimiter, validateBody(publicLeadSchema), submitLeadByType('enquiry'));
router.post('/demo-bookings', formLimiter, validateBody(publicLeadSchema), submitLeadByType('demo'));
router.post(
  '/internship-applications',
  formLimiter,
  validateBody(publicLeadSchema.refine(data => Boolean(data.email), { path: ['email'], message: 'Email is required for application confirmation' })),
  submitLeadByType('apprenticeship')
);
router.post('/contact', formLimiter, validateBody(publicLeadSchema), submitLeadByType('contact'));

router.post('/upload-resume', formLimiter, upload.single('file'), handleResumeUpload);

export default router;
