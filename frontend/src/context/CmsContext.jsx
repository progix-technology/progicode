import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiService } from '../utils/api';

const CmsContext = createContext(null);

const EMPTY_SETTINGS = {
  heroSlides: [],
  marqueeUpdates: [],
  trainingCards: [],
  projects: [],
  testimonials: [],
  gallery: [],
  faqs: [],
  blogs: [],
  socialLinks: {},
};

const CMS_CACHE_KEY = 'progicode_cms_cache_v1';
const CMS_CACHE_TTL = 5 * 60 * 1000;

function readCmsCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CMS_CACHE_KEY) || 'null');
    if (!cached || Date.now() - cached.timestamp > CMS_CACHE_TTL) return null;
    return cached.data;
  } catch {
    return null;
  }
}

function writeCmsCache(data) {
  try {
    localStorage.setItem(CMS_CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data }));
  } catch {
    // Cache is an optimization; CMS remains fully functional without it.
  }
}

function preloadHeroImages(settings) {
  // Only warm the first slide during initial boot. Other slides use lazy loading
  // so twelve remote images do not compete with the first visible banner.
  (settings?.heroSlides || []).slice(0, 1).forEach((slide) => {
    [slide.rightBgImage, slide.watermarkImage, ...(slide.collage || []).map((image) => image.src)]
      .filter(Boolean)
      .forEach((src) => {
        const image = new Image();
        image.src = src.includes('images.unsplash.com')
          ? `${src}${src.includes('?') ? '&' : '?'}auto=format&fm=webp&q=72`
          : src;
      });
  });
}

export function CmsProvider({ children }) {
  const cached = readCmsCache();
  const [courses, setCourses] = useState([]);
  const [batches, setBatches] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [services, setServices] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [siteSettings, setSiteSettings] = useState(cached?.siteSettings || EMPTY_SETTINGS);
  const [loading, setLoading] = useState(true);

  const refreshCmsData = useCallback(async () => {
    const settingsPromise = apiService.getSiteSettings()
      .then((st) => {
        if (!st?.data) return;
        const nextSettings = { ...EMPTY_SETTINGS, ...st.data };
        setSiteSettings(nextSettings);
        preloadHeroImages(nextSettings);
        writeCmsCache({
          ...(readCmsCache() || {}),
          siteSettings: nextSettings,
        });
      })
      .catch((err) => console.warn('CMS site settings unreachable:', err.message));

    const contentPromise = Promise.allSettled([
      apiService.getCourses(),
      apiService.getBatches(),
      apiService.getPrograms(),
      apiService.getServices(),
      apiService.getBlogs(),
    ]).then(([c, b, p, s, bl]) => {
      if (c.status === 'fulfilled') setCourses(c.value?.data || []);
      if (b.status === 'fulfilled') setBatches(b.value?.data || []);
      if (p.status === 'fulfilled') setPrograms(p.value?.data || []);
      if (s.status === 'fulfilled') setServices(s.value?.data || []);
      if (bl.status === 'fulfilled') setBlogs(bl.value?.data || []);
    });

    await settingsPromise;
    setLoading(false);
    await contentPromise;
  }, []);

  useEffect(() => {
    refreshCmsData();
  }, [refreshCmsData]);

  return (
    <CmsContext.Provider
      value={{ courses, batches, programs, services, blogs, siteSettings, loading, refreshCmsData }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  return (
    useContext(CmsContext) || {
      courses: [],
      batches: [],
      programs: [],
      services: [],
      blogs: [],
      siteSettings: EMPTY_SETTINGS,
      loading: false,
      refreshCmsData: async () => {},
    }
  );
}
