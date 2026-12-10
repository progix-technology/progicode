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

export function CmsProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [batches, setBatches] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [services, setServices] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [siteSettings, setSiteSettings] = useState(EMPTY_SETTINGS);
  const [loading, setLoading] = useState(true);

  const refreshCmsData = useCallback(async () => {
    try {
      const [c, b, p, s, bl, st] = await Promise.all([
        apiService.getCourses(),
        apiService.getBatches(),
        apiService.getPrograms(),
        apiService.getServices(),
        apiService.getBlogs(),
        apiService.getSiteSettings(),
      ]);
      setCourses(c?.data || []);
      setBatches(b?.data || []);
      setPrograms(p?.data || []);
      setServices(s?.data || []);
      setBlogs(bl?.data || []);
      if (st?.data) setSiteSettings({ ...EMPTY_SETTINGS, ...st.data });
    } catch (err) {
      console.warn('CMS API unreachable:', err.message);
    } finally {
      setLoading(false);
    }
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
