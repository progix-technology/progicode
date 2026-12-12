import { z } from 'zod';

export const robotsPolicy = z.enum(['index, follow', 'noindex, nofollow', 'index, nofollow', 'noindex, follow']);
export const pagePath = /^\/(?:[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*\/?)?$/;

function isHttps(value) {
  try {
    const url = new URL(value);
    return /^https:\/\//i.test(value) && !/[\s\\]/.test(value) && !url.username && !url.password;
  } catch { return false; }
}

export const httpsUrl = z.string().max(2048).refine(v => !v || isHttps(v), 'Use an absolute HTTPS URL without credentials');
export const canonical = httpsUrl.refine(value => {
  if (!value) return true;
  if (!isHttps(value)) return false;
  const site = process.env.PUBLIC_SITE_URL || 'https://training.progixtechnology.com';
  return URL.canParse(site) && new URL(value).origin === new URL(site).origin;
}, 'Canonical must use the configured public site origin');

const types = new Set('Organization EducationalOrganization LocalBusiness WebSite WebPage AboutPage ContactPage Course CourseInstance EducationEvent Article BlogPosting BreadcrumbList ListItem FAQPage Question Answer Person PostalAddress Offer ImageObject'.split(' '));
const urlKeys = new Set(['@id', 'url', 'sameAs', 'image', 'logo', 'item', 'contentUrl', 'thumbnailUrl', 'mainEntityOfPage']);

function validNode(value, depth = 0, key = '') {
  if (depth > 12 || value === null) return false;
  if (Array.isArray(value)) return value.length > 0 && value.every(v => validNode(v, depth + 1, key));
  if (typeof value !== 'object') {
    if (urlKeys.has(key)) return typeof value === 'string' && isHttps(value);
    return typeof value !== 'string' || !/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(value.trim()) || isHttps(value);
  }
  if (depth === 0 && value['@context'] !== 'https://schema.org') return false;
  if (!types.has(value['@type']) && !(depth === 0 && Array.isArray(value['@graph']) && !('@type' in value))) return false;
  return Object.entries(value).every(([name, child]) => {
    if (name === '@context') return depth === 0;
    if (name === '@type') return types.has(child);
    if (name === '@graph') return depth === 0 && Array.isArray(child) && child.length > 0 &&
      child.every(node => node && types.has(node['@type']) && validNode(node, depth + 1));
    return (name === '@id' || /^[a-z][a-zA-Z0-9]*$/.test(name)) && validNode(child, depth + 1, name);
  });
}

export const jsonLd = z.string().max(20000).refine(raw => {
  if (!raw) return true;
  if (raw.length > 20000) return false;
  try {
    const value = JSON.parse(raw);
    return value !== null && typeof value === 'object' && !Array.isArray(value) && validNode(value);
  } catch { return false; }
}, 'Expected a supported schema.org JSON-LD object or @graph');

export function safeSeo(value) {
  const seo = value?.toObject?.() ?? value;
  if (!seo) return seo;
  return { ...seo, canonicalUrl: canonical.safeParse(seo.canonicalUrl).success ? seo.canonicalUrl : '',
    ogImage: httpsUrl.safeParse(seo.ogImage).success ? seo.ogImage : '',
    robots: robotsPolicy.safeParse(seo.robots).success ? seo.robots : 'index, follow',
    schemaJsonLd: jsonLd.safeParse(seo.schemaJsonLd).success ? seo.schemaJsonLd : '' };
}
