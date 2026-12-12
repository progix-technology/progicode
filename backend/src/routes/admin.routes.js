import { Router } from 'express';
import Course from '../models/Course.js';
import Batch from '../models/Batch.js';
import Program from '../models/Program.js';
import Service from '../models/Service.js';
import Blog from '../models/Blog.js';
import { protectAdmin, restrictTo } from '../middlewares/auth.middleware.js';
import { validateBody } from '../middlewares/validate.middleware.js';
import { upload } from '../middlewares/upload.middleware.js';
import { seoPageSchema } from '../validators/schemas.js';
import {
  courseSchema, courseUpdateSchema, batchSchema, batchUpdateSchema, programSchema, programUpdateSchema,
  serviceSchema, serviceUpdateSchema, blogSchema, blogUpdateSchema, siteSettingsSchema, leadUpdateSchema,
} from '../validators/admin.schemas.js';
import {
  createCrudController,
  getSiteSettings,
  updateSiteSettings,
  getDashboardStats,
} from '../controllers/cms.controller.js';
import {
  listLeadsAdmin,
  downloadLeadResume,
  exportLeadsAdmin,
  updateLeadAdmin,
  deleteLeadAdmin,
  testLeadEmailAdmin,
} from '../controllers/lead.controller.js';
import { handleFileUpload } from '../controllers/upload.controller.js';
import {
  listSeoPagesAdmin,
  upsertSeoPageAdmin,
  deleteSeoPageAdmin,
} from '../controllers/seo.controller.js';

const router = Router();

router.use(protectAdmin);

const courseCtrl = createCrudController(Course);
const batchCtrl = createCrudController(Batch);
const programCtrl = createCrudController(Program);
const serviceCtrl = createCrudController(Service);
const blogCtrl = createCrudController(Blog);

router.get('/stats', getDashboardStats);

router.get('/leads', listLeadsAdmin);
router.get('/leads/export', exportLeadsAdmin);
router.get('/leads/:id/resume', downloadLeadResume);
router.put('/leads/:id', validateBody(leadUpdateSchema), updateLeadAdmin);
router.delete('/leads/:id', restrictTo('super_admin'), deleteLeadAdmin);

router.get('/batches', batchCtrl.listAdmin);
router.post('/batches', validateBody(batchSchema), batchCtrl.create);
router.put('/batches/:id', validateBody(batchUpdateSchema), batchCtrl.update);
router.delete('/batches/:id', restrictTo('super_admin', 'editor'), batchCtrl.remove);

router.use(restrictTo('super_admin', 'editor'));

router.get('/courses', courseCtrl.listAdmin);
router.post('/courses', validateBody(courseSchema), courseCtrl.create);
router.put('/courses/:id', validateBody(courseUpdateSchema), courseCtrl.update);
router.delete('/courses/:id', courseCtrl.remove);

router.get('/programs', programCtrl.listAdmin);
router.post('/programs', validateBody(programSchema), programCtrl.create);
router.put('/programs/:id', validateBody(programUpdateSchema), programCtrl.update);
router.delete('/programs/:id', programCtrl.remove);

router.get('/services', serviceCtrl.listAdmin);
router.post('/services', validateBody(serviceSchema), serviceCtrl.create);
router.put('/services/:id', validateBody(serviceUpdateSchema), serviceCtrl.update);
router.delete('/services/:id', serviceCtrl.remove);

router.get('/blogs', blogCtrl.listAdmin);
router.post('/blogs', validateBody(blogSchema), blogCtrl.create);
router.put('/blogs/:id', validateBody(blogUpdateSchema), blogCtrl.update);
router.delete('/blogs/:id', blogCtrl.remove);

router.get('/site-settings', getSiteSettings);
router.put('/site-settings', validateBody(siteSettingsSchema), updateSiteSettings);

router.get('/seo-pages', listSeoPagesAdmin);
router.post('/seo-pages', validateBody(seoPageSchema), upsertSeoPageAdmin);
router.delete('/seo-pages/:id', deleteSeoPageAdmin);

router.post('/upload', upload.single('file'), handleFileUpload);
router.post('/test-email', testLeadEmailAdmin);

export default router;
