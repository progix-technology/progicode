import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { apiService } from '../../utils/api';
import { useCms } from '../../context/CmsContext';
import { httpsUrl } from '../../utils/httpsUrl';

function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SeoHead() {
  const { pathname } = useLocation();
  const { courses, services, programs, blogs } = useCms();

  useEffect(() => {
    document.getElementById('progix-jsonld')?.remove();
    document.getElementById('progix-canonical')?.remove();
    document.querySelector('meta[property="og:image"]')?.remove();
    setMeta('name', 'robots', 'index, follow');
    if (pathname.startsWith('/admin')) {
      document.title = 'Admin CMS | ProgiCode';
      setMeta('name', 'robots', 'noindex, nofollow');
      return undefined;
    }

    let cancelled = false;

    async function apply() {
      let seo;
      const matchItem = (prefix, list, imgKey) => {
        if (!pathname.startsWith(prefix)) return null;
        const slug = pathname.slice(prefix.length).replace(/\/$/, '');
        const item = list.find((x) => x.slug === slug);
        return item
          ? {
              metaTitle: item.seo?.metaTitle || `${item.title} in Lucknow | ProgiCode`,
              metaDescription: item.seo?.metaDescription || item.shortDescription,
              keywords: item.seo?.keywords || item.skills || [],
              ogImage: item.seo?.ogImage || item[imgKey],
              canonicalUrl: item.seo?.canonicalUrl,
              robots: item.seo?.robots || 'index, follow',
              schemaJsonLd: item.seo?.schemaJsonLd || '',
            }
          : null;
      };

      seo =
        matchItem('/training/courses/', courses, 'thumbnail') ||
        matchItem('/services/', services, 'image') ||
        matchItem('/training/programs/', programs, 'image') ||
        matchItem('/blogs/', blogs, 'coverImage');

      if (!seo) {
        const res = await apiService.getSeoForRoute(pathname).catch(() => null);
        seo = res?.data || null;
      }

      if (cancelled || !seo) return;

      if (seo.metaTitle) {
        document.title = seo.metaTitle;
        setMeta('property', 'og:title', seo.metaTitle);
      }
      if (seo.metaDescription) {
        setMeta('name', 'description', seo.metaDescription);
        setMeta('property', 'og:description', seo.metaDescription);
      }
      if (seo.keywords?.length) setMeta('name', 'keywords', seo.keywords.join(', '));
      setMeta('name', 'robots', seo.robots || 'index, follow');
      const image = httpsUrl(seo.ogImage);
      if (image) setMeta('property', 'og:image', image);
      const href = httpsUrl(seo.canonicalUrl);
      if (href) document.head.appendChild(Object.assign(document.createElement('link'), {
        id: 'progix-canonical', rel: 'canonical', href,
      }));

      const existing = document.getElementById('progix-jsonld');
      if (seo.schemaJsonLd) {
        const s = existing || Object.assign(document.createElement('script'), { id: 'progix-jsonld', type: 'application/ld+json' });
        s.textContent = seo.schemaJsonLd;
        if (!existing) document.head.appendChild(s);
      } else if (existing) {
        existing.remove();
      }
    }

    apply();
    return () => {
      cancelled = true;
    };
  }, [pathname, courses, services, programs, blogs]);

  return null;
}
