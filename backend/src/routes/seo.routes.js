import { Router } from 'express';
import { renderSitemapXml, renderRobotsTxt } from '../controllers/seo.controller.js';

const router = Router();

router.get('/sitemap.xml', renderSitemapXml);
router.get('/robots.txt', renderRobotsTxt);

export default router;
