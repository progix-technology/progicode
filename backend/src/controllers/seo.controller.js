import SeoPage from '../models/SeoPage.js';
import Course from '../models/Course.js';
import Service from '../models/Service.js';
import Program from '../models/Program.js';
import Blog from '../models/Blog.js';
import { safeSeo, pagePath } from '../validators/seo.js';

export async function getSeoForRoute(req, res, next) {
  try {
    const routePath = req.query.path || '/';
    const seo = await SeoPage.findOne({ routePath });
    res.json({ success: true, data: safeSeo(seo) });
  } catch (err) {
    next(err);
  }
}

export async function listSeoPagesAdmin(req, res, next) {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 100);
    const [pages, total] = await Promise.all([
      SeoPage.find().sort({ routePath: 1 }).skip((page - 1) * limit).limit(limit),
      SeoPage.countDocuments(),
    ]);
    res.json({ success: true, data: pages, meta: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (err) {
    next(err);
  }
}

export async function upsertSeoPageAdmin(req, res, next) {
  try {
    const { routePath } = req.body;
    const saved = await SeoPage.findOneAndUpdate({ routePath }, req.body, {
      new: true,
      upsert: true,
      runValidators: true,
    });
    res.json({ success: true, data: saved });
  } catch (err) {
    next(err);
  }
}

export async function deleteSeoPageAdmin(req, res, next) {
  try {
    await SeoPage.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'SEO entry deleted' });
  } catch (err) {
    next(err);
  }
}

export async function renderSitemapXml(_req, res, next) {
  try {
    const siteUrl = (process.env.PUBLIC_SITE_URL || 'https://training.progixtechnology.com').replace(
      /\/$/,
      ''
    );

    const [staticPages, courses, services, programs, blogs] = await Promise.all([
      SeoPage.find({ robots: { $not: /noindex/i } }),
      Course.find({ isActive: true }).select('slug updatedAt'),
      Service.find({ isActive: true }).select('slug updatedAt'),
      Program.find({ isActive: true }).select('slug updatedAt'),
      Blog.find({ isActive: true }).select('slug updatedAt'),
    ]);

    const urls = [];

    staticPages.forEach((p) => {
      if (!pagePath.test(p.routePath)) return;
      urls.push({
        loc: `${siteUrl}${p.routePath}`,
        lastmod: p.updatedAt.toISOString(),
        changefreq: p.changefreq || 'weekly',
        priority: p.priority || 0.8,
      });
    });

    courses.forEach((c) => {
      urls.push({
        loc: `${siteUrl}/training/courses/${c.slug}`,
        lastmod: c.updatedAt.toISOString(),
        changefreq: 'weekly',
        priority: 0.9,
      });
    });

    services.forEach((s) => {
      urls.push({
        loc: `${siteUrl}/services/${s.slug}`,
        lastmod: s.updatedAt.toISOString(),
        changefreq: 'weekly',
        priority: 0.9,
      });
    });

    programs.forEach((pr) => {
      urls.push({
        loc: `${siteUrl}/training/programs/${pr.slug}`,
        lastmod: pr.updatedAt.toISOString(),
        changefreq: 'monthly',
        priority: 0.8,
      });
    });

    blogs.forEach((b) => {
      urls.push({
        loc: `${siteUrl}/blogs/${b.slug}`,
        lastmod: b.updatedAt.toISOString(),
        changefreq: 'weekly',
        priority: 0.85,
      });
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    next(err);
  }
}

export function renderRobotsTxt(_req, res) {
  const siteUrl = (process.env.PUBLIC_SITE_URL || 'https://training.progixtechnology.com').replace(
    /\/$/,
    ''
  );
  const content = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin-login

Sitemap: ${siteUrl}/sitemap.xml
`;
  res.type('text/plain').send(content);
}
