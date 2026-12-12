import { compressAdminImage, formatFileSize } from './imageCompressor';

// Production uses Vercel's same-origin /api rewrite so HttpOnly admin cookies
// remain first-party. Local development can continue using the configured API.
const configuredBase = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const BASE = (import.meta.env.PROD ? '/api' : configuredBase).replace(/\/$/, '');
export const ADMIN_TOKEN_KEY = 'progix_admin_session';
let csrfToken = '';

async function request(path, options = {}) {
  const isForm = options.body instanceof FormData;
  const admin = path.startsWith('/admin/') || path.startsWith('/auth/');
  const login = path === '/auth/login';
  const res = await fetch(`${BASE}${path.startsWith('/') ? path : `/${path}`}`, {
    ...options,
    credentials: admin ? 'include' : 'omit',
    headers: {
      ...(options.body && !isForm ? { 'Content-Type': 'application/json' } : {}),
      ...(login ? { 'X-Admin-Login': '1' } : {}),
      ...(admin && !login && options.method && options.method !== 'GET' ? { 'X-CSRF-Token': csrfToken } : {}),
      ...(options.headers || {}),
    },
    body:
      options.body && !isForm && typeof options.body === 'object'
        ? JSON.stringify(options.body)
        : options.body,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.errors?.join(', ') || data.message || `HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  if (login || path === '/auth/me') csrfToken = data.csrfToken || '';
  if (path === '/auth/logout' || data.requiresLogin) csrfToken = '';
  return data;
}

function adminReq(path, options = {}) {
  return request(`/admin${path.startsWith('/') ? path : `/${path}`}`, {
    ...options,
  });
}

export const apiService = {
  getToken: () => '',
  setToken: () => {},

  loginAdmin: async (email, password) => {
    const res = await request('/auth/login', { method: 'POST', body: { email, password } });
    return res;
  },

  getCurrentAdmin: () => request('/auth/me'),
  verifyCode: (challenge, code) => request('/auth/login', { method: 'POST', body: { challenge, code } }),
  sessions: () => request('/auth/sessions'),
  revokeSession: id => request('/auth/sessions/' + id, { method: 'DELETE' }),
  logoutAdmin: () => request('/auth/logout', { method: 'POST' }),

  changeAdminPassword: (body) => {
    return request('/auth/change-password', {
      method: 'PUT',
      body,
    });
  },

  getCourses: () => request('/courses'),
  getCatalogMenu: () => request('/catalog-menu'),
  getBatches: () => request('/batches'),
  getPrograms: () => request('/programs'),
  getServices: () => request('/services'),
  getBlogs: () => request('/blogs'),
  getSiteSettings: () => request('/site-settings'),
  getSeoForRoute: (p) => request(`/seo?path=${encodeURIComponent(p)}`),

  submitEnquiry: (body) => request('/enquiries', { method: 'POST', body }),
  bookDemo: (body) => request('/demo-bookings', { method: 'POST', body }),
  submitContact: (body) => request('/contact', { method: 'POST', body }),

  applyInternship: async (data) => {
    let resumeId;
    const { resume, ...application } = data;
    const file = resume?.[0];
    if (file instanceof File) {
      const fd = new FormData();
      fd.append('file', file);
      const uploaded = await request('/upload-resume', { method: 'POST', body: fd });
      resumeId = uploaded?.resumeId;
      if (!resumeId) throw new Error('Resume upload failed');
    }
    return request('/internship-applications', {
      method: 'POST',
      body: { ...application, resumeId },
    });
  },

  getAdminLeads: () => adminReq('/leads?page=1&limit=100'),
  adminResumeHref: id => `${BASE}/admin/leads/${encodeURIComponent(id)}/resume`,
  updateAdminLead: (id, body) => adminReq(`/leads/${id}`, { method: 'PUT', body }),
  deleteAdminLead: (id) => adminReq(`/leads/${id}`, { method: 'DELETE' }),
  testLeadEmail: () => adminReq('/test-email', { method: 'POST' }),

  listAdminResource: (res) => adminReq(`/${res}?page=1&limit=100`),
  createAdminResource: (res, body) => adminReq(`/${res}`, { method: 'POST', body }),
  updateAdminResource: (res, id, body) => adminReq(`/${res}/${id}`, { method: 'PUT', body }),
  deleteAdminResource: (res, id) => adminReq(`/${res}/${id}`, { method: 'DELETE' }),

  getAdminSiteSettings: () => adminReq('/site-settings'),
  updateAdminSiteSettings: (body) => adminReq('/site-settings', { method: 'PUT', body }),

  listAdminSeoPages: () => adminReq('/seo-pages?page=1&limit=100'),
  upsertAdminSeoPage: (body) => adminReq('/seo-pages', { method: 'POST', body }),
  deleteAdminSeoPage: (id) => adminReq(`/seo-pages/${id}`, { method: 'DELETE' }),

  uploadAdminFile: async (rawFile) => {
    const { file, originalBytes } = await compressAdminImage(rawFile);
    const fd = new FormData();
    fd.append('file', file);
    const res = await adminReq('/upload', { method: 'POST', body: fd });
    return {
      ...res,
      rawOriginalSize: formatFileSize(originalBytes),
    };
  },
};

export default apiService;
