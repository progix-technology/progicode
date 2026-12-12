import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquare,
  Calendar,
  GraduationCap,
  Briefcase,
  BookOpen,
  Globe,
  Search,
  Settings,
  LogOut,
  Download,
  Trash2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Plus,
  Edit3,
  Upload,
  CheckCircle,
  ExternalLink,
  Menu,
  X,
  RefreshCw,
  FileText,
  Sparkles,
  Code2,
  Star,
  KeyRound,
  User,
} from 'lucide-react';
import { projectCategories } from '../data/constants';
import progicodeLogo from '../assets/progicode-logo.png';
import { apiService } from '../utils/api';
import { useCms } from '../context/CmsContext';

const slugify = (s = '') =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const splitList = (val, sep = ',') =>
  Array.isArray(val) ? val : String(val || '').split(sep).map((s) => s.trim()).filter(Boolean);

const INP = 'w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:border-[#1D4ED8] focus:outline-none';
const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '');

export default function Admin() {
  const { refreshCmsData } = useCms();

  const [authed, setAuthed] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const authRequestRef = useRef(0);
  const [adminUser, setAdminUser] = useState({ email: 'progixtechnology@gmail.com', role: 'super_admin' });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [authErr, setAuthErr] = useState('');
  const [challenge, setChallenge] = useState('');
  const [code, setCode] = useState('');
  const [security, setSecurity] = useState(null);
  const showSecurity = async () => {
    try { setSecurity(await apiService.sessions()); } catch (err) { notify(err.message); }
  };

  const [tab, setTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [leadType, setLeadType] = useState('all');
  const [leadStatus, setLeadStatus] = useState('all');
  const [toast, setToast] = useState('');
  const [busy, setBusy] = useState(false);
  const [modal, setModal] = useState(null);

  const [leads, setLeads] = useState([]);
  const [courses, setCourses] = useState([]);
  const [batches, setBatches] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [services, setServices] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [seoPages, setSeoPages] = useState([]);
  const [settings, setSettings] = useState({
    marqueeUpdates: [],
    faqs: [],
    trainingCards: [],
    projects: [],
    testimonials: [],
    socialLinks: {},
  });

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadAll = useCallback(async () => {
    setBusy(true);
    try {
      const [l, c, b, p, s, bl, seo, st] = await Promise.all([
        apiService.getAdminLeads(),
        apiService.listAdminResource('courses'),
        apiService.listAdminResource('batches'),
        apiService.listAdminResource('programs'),
        apiService.listAdminResource('services'),
        apiService.listAdminResource('blogs'),
        apiService.listAdminSeoPages(),
        apiService.getAdminSiteSettings(),
      ]);
      setLeads(l?.data || []);
      setCourses(c?.data || []);
      setBatches(b?.data || []);
      setPrograms(p?.data || []);
      setServices(s?.data || []);
      setBlogs(bl?.data || []);
      setSeoPages(seo?.data || []);
      if (st?.data) setSettings(st.data);
    } catch (err) {
      if (err?.status === 401) {
        setAuthed(false);
      } else {
        notify(`API Error: ${err.message}`);
      }
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    if (authed) loadAll();
  }, [authed, loadAll]);

  useEffect(() => {
    const requestId = ++authRequestRef.current;
    apiService.getCurrentAdmin()
      .then((res) => {
        if (requestId !== authRequestRef.current) return;
        setAdminUser(res.admin);
        setAuthed(true);
      })
      .catch(() => {
        if (requestId === authRequestRef.current) setAuthed(false);
      })
      .finally(() => {
        if (requestId === authRequestRef.current) setAuthChecking(false);
      });
  }, []);

  const onLogin = async (e) => {
    e.preventDefault();
    // Invalidate the initial /auth/me request so a late 401 cannot undo a
    // successful login and send the user back to the login screen.
    authRequestRef.current += 1;
    setAuthChecking(false);
    setAuthErr('');
    setBusy(true);
    try {
      const res = challenge ? await apiService.verifyCode(challenge, code) : await apiService.loginAdmin(email.trim(), password);
      if (res.challenge) {
        setChallenge(res.challenge);
        setPassword('');
        return;
      }
      if (res?.success) {
        setChallenge('');
        setCode('');
        setSecurity(null);
        setAdminUser(res.admin);
        setAuthed(true);
      }
    } catch (err) {
      setAuthErr(err.message || 'Invalid credentials or backend offline');
    } finally {
      setBusy(false);
    }
  };

  const onLogout = () => {
    apiService.logoutAdmin().finally(() => {
      setAuthed(false);
      setPassword('');
    });
  };

  const onUpload = async (inputOrFile, cb) => {
    const isEvent = inputOrFile && inputOrFile.target;
    const file = isEvent ? inputOrFile.target.files?.[0] : inputOrFile;
    if (isEvent) inputOrFile.target.value = '';
    if (!file) return;
    setBusy(true);
    notify('Compressing & uploading to Cloudinary...');
    try {
      const res = await apiService.uploadAdminFile(file);
      if (res?.url) {
        cb(res.url);
        const orig = res.rawOriginalSize || res.compression?.originalSize;
        const comp = res.compression?.compressedSize;
        const where = res.storage === 'cloudinary' ? `Cloudinary (${res.folder})` : 'server';
        notify(
          orig && comp
            ? `Compressed & saved to ${where} (${orig} → ${comp})!`
            : `Saved to ${where}!`
        );
      }
    } catch (err) {
      notify(`Upload Error: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const setField = (key, val) =>
    setModal((m) => ({ ...m, data: { ...m.data, [key]: val } }));

  const onSaveModal = async (e) => {
    e.preventDefault();
    if (!modal) return;
    const { kind, data, isNew } = modal;
    setBusy(true);

    try {
      if (kind === 'course') {
        const body = {
          ...data,
          slug: data.slug || slugify(data.title),
          skills: splitList(data.skillsText),
          projects: splitList(data.projectsText),
          careerPaths: splitList(data.careerPathsText),
          syllabus: (data.syllabus || [])
            .map((m, i) => ({
              module: m.module || `Module ${i + 1}`,
              title: (m.title || '').trim(),
              topics: splitList(m.topicsText ?? m.topics),
            }))
            .filter((m) => m.title || m.topics.length),
          faqs: (data.faqs || [])
            .map((f) => ({ q: (f.q || '').trim(), a: (f.a || '').trim() }))
            .filter((f) => f.q && f.a),
          seo: {
            metaTitle: data.seoMetaTitle || `${data.title} in Lucknow | ProgiCode`,
            metaDescription: data.seoMetaDescription || data.shortDescription || '',
            keywords: splitList(data.seoKeywordsText),
          },
        };
        isNew
          ? await apiService.createAdminResource('courses', body)
          : await apiService.updateAdminResource('courses', body._id, body);
      } else if (kind === 'batch') {
        const c = courses.find((x) => x.slug === data.courseSlug);
        const body = {
          ...data,
          courseTitle: c?.title || data.courseTitle || data.courseSlug,
          seatsTotal: Number(data.seatsTotal) || 20,
          seatsAvailable: Number(data.seatsAvailable) || 0,
        };
        isNew
          ? await apiService.createAdminResource('batches', body)
          : await apiService.updateAdminResource('batches', body._id, body);
      } else if (kind === 'program') {
        const body = {
          ...data,
          slug: data.slug || slugify(data.title),
          technologies: splitList(data.technologiesText),
          eligibility: splitList(data.eligibilityText, '\n'),
          outcomes: splitList(data.outcomesText, '\n'),
          highlights: splitList(data.highlightsText, '\n'),
        };
        isNew
          ? await apiService.createAdminResource('programs', body)
          : await apiService.updateAdminResource('programs', body._id, body);
      } else if (kind === 'service') {
        const body = {
          ...data,
          slug: data.slug || slugify(data.title),
          deliverables: splitList(data.deliverablesText, '\n'),
          seo: {
            metaTitle: data.seoMetaTitle || `${data.title} in Lucknow | ProgiCode`,
            metaDescription: data.seoMetaDescription || data.shortDescription || '',
          },
        };
        isNew
          ? await apiService.createAdminResource('services', body)
          : await apiService.updateAdminResource('services', body._id, body);
      } else if (kind === 'blog') {
        const body = {
          ...data,
          slug: data.slug || slugify(data.title),
          tags: splitList(data.tagsText),
          seo: {
            metaTitle: data.seoMetaTitle || `${data.title} | ProgiCode Tech Blog Lucknow`,
            metaDescription: data.seoMetaDescription || data.excerpt || '',
            keywords: splitList(data.tagsText),
          },
        };
        isNew
          ? await apiService.createAdminResource('blogs', body)
          : await apiService.updateAdminResource('blogs', body._id, body);
      } else if (kind === 'seo') {
        await apiService.upsertAdminSeoPage({
          ...data,
          routePath: data.routePath.startsWith('/') ? data.routePath : `/${data.routePath}`,
          keywords: splitList(data.keywordsText),
          priority: Number(data.priority) || 0.8,
        });
      } else if (kind === 'lead') {
        await apiService.updateAdminLead(data._id, {
          status: data.status,
          adminNotes: data.adminNotes,
        });
      } else if (kind === 'project') {
        const item = {
          id: data.id || Date.now(),
          title: data.title,
          category: data.category || 'Web Development',
          studentBatch: data.studentBatch || 'ProgiCode Offline Batch',
          description: data.description,
          image: data.image,
          technology: splitList(data.technologyText),
          features: splitList(data.featuresText),
          liveDemo: data.liveDemo || '#',
          github: data.github || '#',
          isDemo: Boolean(data.isDemo),
        };
        const list = [...(settings.projects || [])];
        if (isNew) list.unshift(item);
        else list[modal.index] = item;
        await apiService.updateAdminSiteSettings({ projects: list });
        setSettings((s) => ({ ...s, projects: list }));
      } else if (kind === 'testimonial') {
        const item = {
          id: data.id || Date.now(),
          name: data.name,
          course: data.course,
          batch: data.batch || 'Offline Classroom Batch',
          rating: Number(data.rating) || 5,
          outcome: data.outcome || '',
          company: data.company || '',
          image: data.image,
          text: data.text,
        };
        const list = [...(settings.testimonials || [])];
        if (isNew) list.unshift(item);
        else list[modal.index] = item;
        await apiService.updateAdminSiteSettings({ testimonials: list });
        setSettings((s) => ({ ...s, testimonials: list }));
      } else if (kind === 'password') {
        if ((data.newPassword || '').length < 8) {
          throw new Error('New password must be at least 8 characters');
        }
        if (data.newPassword !== data.confirmPassword) {
          throw new Error('New password and confirm password do not match');
        }
        await apiService.changeAdminPassword({
          currentPassword: data.currentPassword,
          newPassword: data.newPassword,
        });
        setModal(null);
        setAuthed(false);
        setPassword('');
        notify('Password updated. Please log in again.');
        return;
      }

      setModal(null);
      notify('Saved to database!');
      await Promise.all([loadAll(), refreshCmsData()]);
    } catch (err) {
      notify(err.message);
    } finally {
      setBusy(false);
    }
  };

  const onDelete = async (resource, item) => {
    if (!window.confirm(`Delete "${item.title || item.batchName || item.pageName || item.name}"?`)) return;
    setBusy(true);
    try {
      if (resource === 'seo-pages') await apiService.deleteAdminSeoPage(item._id);
      else if (resource === 'leads') await apiService.deleteAdminLead(item._id);
      else await apiService.deleteAdminResource(resource, item._id);
      notify('Deleted');
      await Promise.all([loadAll(), refreshCmsData()]);
    } catch (err) {
      notify(err.message);
    } finally {
      setBusy(false);
    }
  };

  const deleteSettingItem = async (field, index, label) => {
    if (!window.confirm(`Delete "${label}"?`)) return;
    setBusy(true);
    try {
      const next = (settings[field] || []).filter((_, i) => i !== index);
      await apiService.updateAdminSiteSettings({ [field]: next });
      setSettings((s) => ({ ...s, [field]: next }));
      await refreshCmsData();
      notify('Deleted from MongoDB!');
    } catch (err) {
      notify(err.message);
    } finally {
      setBusy(false);
    }
  };

  const onSaveSettings = async () => {
    setBusy(true);
    try {
      await apiService.updateAdminSiteSettings({
        marqueeUpdates: settings.marqueeUpdates,
        faqs: settings.faqs,
        trainingCards: settings.trainingCards,
        socialLinks: settings.socialLinks,
      });
      await refreshCmsData();
      notify('Site settings saved to MongoDB!');
    } catch (err) {
      notify(err.message);
    } finally {
      setBusy(false);
    }
  };

  const filteredLeads = useMemo(
    () =>
      leads.filter((l) => {
        if (leadType !== 'all' && l.type !== leadType) return false;
        if (leadStatus !== 'all' && l.status !== leadStatus) return false;
        if (!search.trim()) return true;
        const q = search.toLowerCase();
        return [l.name, l.phone, l.email, l.course, l.city].some((v) =>
          v?.toLowerCase().includes(q)
        );
      }),
    [leads, leadType, leadStatus, search]
  );

  const exportCsv = () => {
    if (!filteredLeads.length) return;
    const rows = [
      ['Type', 'Name', 'Phone', 'City', 'Email', 'Course/Subject', 'Status', 'Date', 'Message'],
      ...filteredLeads.map((l) => [
        l.type,
        l.name,
        l.phone,
        l.city || '',
        l.email,
        l.course || l.subject || '',
        l.status,
        l.createdAt ? new Date(l.createdAt).toLocaleDateString() : '',
        (l.message || '').replace(/"/g, '""'),
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v ?? ''}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    Object.assign(document.createElement('a'), { href: url, download: 'progix-leads.csv' }).click();
    URL.revokeObjectURL(url);
  };

  if (authChecking) {
    return <div className="min-h-screen bg-[#071A30] flex items-center justify-center text-sm text-white">Checking admin session…</div>;
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#071A30] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
          <div className="bg-[#0B2239] px-7 py-6 text-center border-b border-slate-800">
            <div className="inline-block bg-white rounded-xl px-4 py-2 mb-3">
              <img src={progicodeLogo} alt="ProgiCode" className="h-9 w-auto object-contain" />
            </div>
            <h1 className="text-lg font-semibold text-white">Dynamic CMS &amp; SEO Admin</h1>
            <p className="text-xs text-sky-200/80 mt-1">ProgiCode &bull; Training &amp; Development, Lucknow</p>
          </div>

          <form onSubmit={onLogin} className="p-7 space-y-4">
            {challenge && <div>
              <label>Email verification code (valid for 5 minutes)
                <input className="w-full rounded border p-2" autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={e => setCode(e.target.value)} />
              </label>
              <button type="button" onClick={() => { setChallenge(''); setCode(''); setAuthErr(''); }}>Start sign-in again</button>
            </div>}
            {authErr && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {authErr}
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">Admin Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  disabled={Boolean(challenge)}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="progixtechnology@gmail.com"
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  disabled={Boolean(challenge)}
                  type={showPwd ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-10 pr-10 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#1D4ED8] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={busy}
              className="w-full py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              {busy ? 'Signing in...' : 'Sign In to Admin CMS'}
            </button>
            <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
              <span>Authorized Personnel Only</span>
              <Link to="/" className="text-[#1D4ED8] font-medium hover:underline">
                &larr; Public Website
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'leads', label: 'Leads & Admissions', icon: MessageSquare, count: leads.length },
    { id: 'courses', label: 'Courses Manager', icon: BookOpen, count: courses.length },
    { id: 'batches', label: 'Upcoming Batches', icon: Calendar, count: batches.length },
    { id: 'programs', label: 'Training Programs', icon: GraduationCap, count: programs.length },
    { id: 'services', label: 'Core IT Services', icon: Briefcase, count: services.length },
    { id: 'blogs', label: 'Blogs Manager', icon: FileText, count: blogs.length },
    { id: 'projects', label: 'Student Projects', icon: Code2, count: (settings.projects || []).length },
    { id: 'testimonials', label: 'Testimonials', icon: Star, count: (settings.testimonials || []).length },
    { id: 'settings', label: 'Marquee, Cards & FAQs', icon: Settings },
    { id: 'seo', label: 'SEO & Sitemap', icon: Globe, count: seoPages.length },
  ];

  const openCourse = (c = null) =>
    setModal({
      kind: 'course',
      isNew: !c,
      data: c
        ? {
          ...c,
          skillsText: (c.skills || []).join(', '),
          projectsText: (c.projects || []).join(', '),
          careerPathsText: (c.careerPaths || []).join(', '),
          syllabus: (c.syllabus || []).map((m) => ({ ...m, topicsText: (m.topics || []).join(', ') })),
          faqs: (c.faqs || []).map((f) => ({ q: f.q || '', a: f.a || '' })),
          seoMetaTitle: c.seo?.metaTitle || `${c.title} in Lucknow | ProgiCode`,
          seoMetaDescription: c.seo?.metaDescription || c.shortDescription || '',
          seoKeywordsText: (c.seo?.keywords || []).join(', '),
        }
        : {
          title: '',
          slug: '',
          category: 'web-development',
          level: 'Beginner to Intermediate',
          mode: 'Offline Classroom',
          duration: '3–6 Months',
          fees: 'Contact for Fees',
          thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=350&fit=crop',
          shortDescription: '',
          description: '',
          skillsText: 'React.js, Node.js, REST APIs, Git',
          projectsText: 'Live Production Capstone',
          careerPathsText: 'Software Developer',
          syllabus: [{ module: 'Module 1', title: 'Core Foundations', topicsText: 'Setup, Architecture, Lab' }],
          faqs: [{ q: 'Who can join this course?', a: 'Students, freshers, and graduates looking for practical offline classroom training in Lucknow.' }],
          isActive: true,
          seoMetaTitle: '',
          seoMetaDescription: '',
          seoKeywordsText: '',
        },
    });

  const openBatch = (b = null) =>
    setModal({
      kind: 'batch',
      isNew: !b,
      data: b || {
        courseSlug: courses[0]?.slug || 'mern-stack-development',
        batchName: 'New Offline Classroom Batch',
        startDate: '2026-12-20',
        duration: '3–6 Months',
        timing: 'Mon–Sat: 10:00 AM – 12:00 PM',
        mode: 'Offline Classroom',
        seatsTotal: 20,
        seatsAvailable: 15,
        status: 'Upcoming',
        isActive: true,
      },
    });

  const openProgram = (p = null) =>
    setModal({
      kind: 'program',
      isNew: !p,
      data: p
        ? {
          ...p,
          technologiesText: (p.technologies || []).join(', '),
          eligibilityText: (p.eligibility || []).join('\n'),
          outcomesText: (p.outcomes || []).join('\n'),
          highlightsText: (p.highlights || []).join('\n'),
        }
        : {
          title: '',
          slug: '',
          duration: '3 Months',
          timing: 'Mon-Sat: 10:00 AM - 6:00 PM',
          mode: 'Offline Classroom',
          image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
          shortDescription: '',
          description: '',
          technologiesText: 'MERN Stack, Python, Flutter',
          eligibilityText: 'B.Tech / BCA / MCA\nFresh Graduates',
          outcomesText: 'Build 2 live projects\nVerified Certificate',
          highlightsText: 'In-office labs\nSenior mentors',
          isActive: true,
        },
    });

  const openService = (s = null) =>
    setModal({
      kind: 'service',
      isNew: !s,
      data: s
        ? {
          ...s,
          deliverablesText: (s.deliverables || []).join('\n'),
          seoMetaTitle: s.seo?.metaTitle || `${s.title} in Lucknow | PROGIX TECHNOLOGIES LLP`,
          seoMetaDescription: s.seo?.metaDescription || s.shortDescription || '',
        }
        : {
          title: '',
          slug: '',
          shortTag: 'Enterprise IT',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&h=600&fit=crop',
          shortDescription: '',
          heroDescription: '',
          deliverablesText: 'Full source code ownership\nAdmin CMS\nDeployment & Support',
          isActive: true,
          seoMetaTitle: '',
          seoMetaDescription: '',
        },
    });

  const openBlog = (bl = null) =>
    setModal({
      kind: 'blog',
      isNew: !bl,
      data: bl
        ? {
          ...bl,
          tagsText: (bl.tags || []).join(', '),
          seoMetaTitle: bl.seo?.metaTitle || `${bl.title} | PROGIX Tech Blog Lucknow`,
          seoMetaDescription: bl.seo?.metaDescription || bl.excerpt || '',
        }
        : {
          title: '',
          slug: '',
          category: 'AI & Software Engineering',
          author: 'PROGIX Team',
          readTime: '5 min read',
          coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1000&h=560&fit=crop',
          excerpt: '',
          content: 'Write your introduction here...\n\n## Key Takeaway\nExplain the technical insight here.',
          tagsText: 'Software Engineering, Lucknow IT, Career',
          isActive: true,
          seoMetaTitle: '',
          seoMetaDescription: '',
        },
    });

  const openSeo = (p = null) =>
    setModal({
      kind: 'seo',
      isNew: !p,
      data: p
        ? { ...p, keywordsText: (p.keywords || []).join(', ') }
        : {
          routePath: '/',
          pageName: '',
          metaTitle: '',
          metaDescription: '',
          keywordsText: 'IT company in Lucknow',
          robots: 'index, follow',
          priority: 0.8,
          changefreq: 'weekly',
          schemaJsonLd: '',
        },
    });

  const openProject = (pr = null, index = -1) =>
    setModal({
      kind: 'project',
      isNew: !pr,
      index,
      data: pr
        ? {
          ...pr,
          technologyText: (pr.technology || []).join(', '),
          featuresText: (pr.features || []).join(', '),
        }
        : {
          title: '',
          category: 'Web Development',
          studentBatch: 'MERN Stack - Lucknow Batch',
          description: '',
          image: '',
          technologyText: 'React, Node.js, MongoDB, Express',
          featuresText: 'JWT Auth, Admin Panel, REST API',
          liveDemo: '#',
          github: '#',
          isDemo: true,
        },
    });

  const openTestimonial = (t = null, index = -1) =>
    setModal({
      kind: 'testimonial',
      isNew: !t,
      index,
      data: t
        ? { ...t }
        : {
          name: '',
          course: 'MERN Stack Development',
          batch: 'Offline Classroom Batch',
          rating: 5,
          outcome: 'Placed as Software Developer',
          company: 'PROGIX TECHNOLOGIES LLP',
          image: '',
          text: '',
        },
    });

  const openPasswordModal = () =>
    setModal({
      kind: 'password',
      isNew: false,
      data: {
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      },
    });

  return (
    <div className="h-dvh overflow-hidden bg-slate-100 flex">
      {toast && (
        <div className="fixed bottom-5 right-5 z-[100] bg-[#071A30] text-white text-xs font-medium px-4 py-3 rounded-xl shadow-xl flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-slate-950/50 z-40 lg:hidden" />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 h-dvh overflow-hidden bg-[#071A30] text-white flex flex-col justify-between transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
      >
        <div className="min-h-0 flex flex-col">
          <div className="relative shrink-0 bg-white border-b border-r border-slate-200 px-4 h-16 flex items-center justify-center">
            <img
              src={progicodeLogo}
              alt="ProgiCode"
              className="h-11 w-auto max-w-[205px] object-contain mx-auto"
            />
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden absolute right-3 text-slate-500 hover:text-slate-800">
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="min-h-0 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden p-3 space-y-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium cursor-pointer ${tab === t.id ? 'bg-[#1D4ED8] text-white' : 'text-slate-300 hover:bg-white/10'
                  }`}
              >
                <span className="flex items-center gap-2.5">
                  <t.icon className="w-4 h-4" />
                  <span>{t.label}</span>
                </span>
                {typeof t.count === 'number' && (
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-white/15">
                    {t.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="shrink-0 p-4 border-t border-white/10 space-y-2">
          <Link
            to="/"
            target="_blank"
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-sky-200"
          >
            View Live Website <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={openPasswordModal}
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-slate-200 cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5" /> Change Password
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-xs font-medium text-red-300 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      <div className="lg:ml-64 flex-1 min-w-0 overflow-y-auto">
        {security && <section className="bg-white p-5 border-b space-y-3">
          <button className="float-right" onClick={() => setSecurity(null)}>Close</button>
          <h2 className="font-semibold">Active sessions</h2>
          {security.sessions.map(s => <div key={s._id} className="break-words text-sm">
            {s.ip} · {s.agent} · {new Date(s.createdAt).toLocaleString()} {' '}
            {s._id === security.current ? '(current session)' : <button className="text-red-700" onClick={async () => {
              try { await apiService.revokeSession(s._id); await showSecurity(); } catch (err) { notify(err.message); }
            }}>Revoke</button>}
          </div>)}
          <h2 className="font-semibold">Recent sign-ins and attempts</h2>
          {security.events.map(event => <p key={event._id} className="text-sm">{new Date(event.createdAt).toLocaleString()} · {event.ip} · {event.event}</p>)}
        </section>}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-7 h-16 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg border border-slate-200">
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-semibold text-slate-900">
                {tabs.find((n) => n.id === tab)?.label}
              </h1>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                {adminUser?.email} &bull; MongoDB Live CMS
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={showSecurity} className="text-xs font-semibold">Sessions</button>
            <button
              type="button"
              onClick={openPasswordModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5 text-[#1D4ED8]" />
              <span className="hidden sm:inline">Change Password</span>
            </button>
            <button
              type="button"
              onClick={loadAll}
              disabled={busy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} /> Refresh
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-7 space-y-6">
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {[
                  ['Leads', leads.length, 'leads'],
                  ['Courses', courses.length, 'courses'],
                  ['Batches', batches.length, 'batches'],
                  ['Programs', programs.length, 'programs'],
                  ['IT Services', services.length, 'services'],
                  ['Blogs', blogs.length, 'blogs'],
                  ['SEO Routes', seoPages.length, 'seo'],
                ].map(([label, val, target]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setTab(target)}
                    className="bg-white p-4 rounded-xl border border-slate-200 hover:border-[#1D4ED8] text-left cursor-pointer"
                  >
                    <span className="text-[11px] font-semibold uppercase text-slate-500">{label}</span>
                    <p className="text-2xl font-semibold text-slate-900 mt-1">{val}</p>
                  </button>
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-slate-200 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-semibold text-slate-900">Quick Create</h2>
                    <Sparkles className="w-4 h-4 text-[#1D4ED8]" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 text-xs font-semibold">
                    <button onClick={() => { setTab('courses'); openCourse(); }} className="p-3.5 rounded-lg border border-slate-200 hover:border-[#1D4ED8] flex items-center gap-2 cursor-pointer">
                      <Plus className="w-4 h-4 text-[#1D4ED8]" /> New Course
                    </button>
                    <button onClick={() => { setTab('batches'); openBatch(); }} className="p-3.5 rounded-lg border border-slate-200 hover:border-[#1D4ED8] flex items-center gap-2 cursor-pointer">
                      <Plus className="w-4 h-4 text-[#1D4ED8]" /> New Batch
                    </button>
                    <button onClick={() => { setTab('services'); openService(); }} className="p-3.5 rounded-lg border border-slate-200 hover:border-[#1D4ED8] flex items-center gap-2 cursor-pointer">
                      <Plus className="w-4 h-4 text-[#1D4ED8]" /> New IT Service
                    </button>
                    <button onClick={() => { setTab('blogs'); openBlog(); }} className="p-3.5 rounded-lg border border-slate-200 hover:border-[#1D4ED8] flex items-center gap-2 cursor-pointer">
                      <Plus className="w-4 h-4 text-[#1D4ED8]" /> Publish New Blog
                    </button>
                    <button onClick={() => { setTab('projects'); openProject(); }} className="p-3.5 rounded-lg border border-slate-200 hover:border-[#1D4ED8] flex items-center gap-2 cursor-pointer">
                      <Plus className="w-4 h-4 text-[#1D4ED8]" /> Add Student Project
                    </button>
                    <button onClick={() => { setTab('testimonials'); openTestimonial(); }} className="p-3.5 rounded-lg border border-slate-200 hover:border-[#1D4ED8] flex items-center gap-2 cursor-pointer">
                      <Plus className="w-4 h-4 text-[#1D4ED8]" /> Add Testimonial
                    </button>
                    <button onClick={() => { setTab('seo'); openSeo(); }} className="p-3.5 rounded-lg border border-slate-200 hover:border-[#1D4ED8] flex items-center gap-2 cursor-pointer">
                      <Globe className="w-4 h-4 text-[#1D4ED8]" /> New Page SEO
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900 mb-1.5">Live Google Sitemap &amp; Robots</h2>
                    <p className="text-xs text-slate-600 mb-3">
                      Database changes automatically update your XML sitemap and dynamic meta tags.
                    </p>
                    <div className="flex gap-2.5">
                      <a href={`${API_ORIGIN}/sitemap.xml`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 text-xs font-semibold">
                        <FileText className="w-3.5 h-3.5 text-[#1D4ED8]" /> /sitemap.xml
                      </a>
                      <a href={`${API_ORIGIN}/robots.txt`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 text-xs font-semibold">
                        <FileText className="w-3.5 h-3.5 text-[#1D4ED8]" /> /robots.txt
                      </a>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <h2 className="text-sm font-semibold text-slate-900 mb-1">Instant Gmail Lead Alerts</h2>
                    <p className="text-xs text-slate-600 mb-3">
                      Every new popup, demo, or contact form submission sends an instant email alert to <code>progixtechnology@gmail.com</code>.
                    </p>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={async () => {
                        setBusy(true);
                        try {
                          const res = await apiService.testLeadEmail();
                          notify(res.message || 'Test lead email sent!');
                        } catch (err) {
                          notify(err.message);
                        } finally {
                          setBusy(false);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                    >
                      <Mail className="w-3.5 h-3.5" /> Send Test Lead Email
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'leads' && (
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search name, mobile, course..."
                      className="pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 w-56"
                    />
                  </div>
                  <select value={leadType} onChange={(e) => setLeadType(e.target.value)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white">
                    <option value="all">All Types</option>
                    <option value="enquiry">Enquiries</option>
                    <option value="demo">Offline Demos</option>
                    <option value="apprenticeship">Training / Resumes</option>
                    <option value="contact">IT Service / Contact</option>
                  </select>
                  <select value={leadStatus} onChange={(e) => setLeadStatus(e.target.value)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white">
                    <option value="all">All Statuses</option>
                    {['New', 'Contacted', 'Demo Scheduled', 'Enrolled', 'Closed'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <button onClick={exportCsv} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer">
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px]">
                    <tr>
                      <th className="px-4 py-3">Type</th>
                      <th className="px-4 py-3">Applicant</th>
                      <th className="px-4 py-3">Course / Subject</th>
                      <th className="px-4 py-3">Message / Resume</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredLeads.length === 0 ? (
                      <tr><td colSpan={6} className="px-4 py-10 text-center text-slate-500">No leads found.</td></tr>
                    ) : (
                      filteredLeads.map((l) => (
                        <tr key={l._id} className="hover:bg-slate-50/80">
                          <td className="px-4 py-3">
                            <span className="px-2 py-0.5 rounded bg-blue-50 text-[#1D4ED8] font-semibold uppercase text-[10px]">{l.type}</span>
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-semibold text-slate-900">{l.name}</p>
                            <p className="text-slate-500">{l.phone}{l.city ? ` • ${l.city}` : ''}</p>
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-medium text-slate-800">{l.course || l.subject || 'General'}</p>
                            {(l.trainingMode || l.duration) && <p className="text-[11px] text-orange-700">{l.trainingMode || l.duration}</p>}
                          </td>
                          <td className="px-4 py-3 max-w-xs">
                            <p className="truncate text-slate-600">{l.message || '—'}</p>
                            {l.resumeId && (
                              <div className="flex flex-wrap gap-x-3 text-[#1D4ED8] font-semibold">
                                <a href={apiService.adminResumeHref(l._id) + '?preview=1'} target="_blank" rel="noopener noreferrer" className="hover:underline">Preview Resume</a>
                                <a href={apiService.adminResumeHref(l._id)} className="hover:underline">Download</a>
                              </div>
                            )}
                          </td>
                          <td className="px-4 py-3 font-semibold">{l.status}</td>
                          <td className="px-4 py-3 text-right space-x-2">
                            <button onClick={() => setModal({ kind: 'lead', isNew: false, data: { ...l } })} className="text-[#1D4ED8] font-semibold hover:underline cursor-pointer">Update</button>
                            <button onClick={() => onDelete('leads', l)} className="text-red-600 font-semibold hover:underline cursor-pointer">Delete</button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'courses' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-xs text-slate-600">Manage all dynamic courses stored in MongoDB.</p>
                <button onClick={() => openCourse()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer">
                  <Plus className="w-4 h-4" /> Add Course
                </button>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {courses.map((c) => (
                  <div key={c._id} className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="h-32 bg-slate-100 relative">
                        <img src={c.thumbnail} alt={c.title} className="w-full h-full object-cover" />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/80 text-white text-[10px] font-semibold uppercase">{c.category}</span>
                      </div>
                      <div className="p-4">
                        <h3 className="text-sm font-semibold text-slate-900">{c.title}</h3>
                        <p className="text-[11px] text-slate-500 mt-0.5">/{c.slug} &bull; {c.duration}</p>
                        <p className="text-xs text-slate-600 mt-2 line-clamp-2">{c.shortDescription}</p>
                      </div>
                    </div>
                    <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex justify-between items-center text-xs">
                      <Link to={`/training/courses/${c.slug}`} target="_blank" className="text-slate-600 hover:text-[#1D4ED8]">Preview &rarr;</Link>
                      <div className="space-x-3">
                        <button onClick={() => openCourse(c)} className="font-semibold text-[#1D4ED8] cursor-pointer"><Edit3 className="w-3.5 h-3.5 inline" /> Edit</button>
                        <button onClick={() => onDelete('courses', c)} className="font-semibold text-red-600 cursor-pointer"><Trash2 className="w-3.5 h-3.5 inline" /> Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'batches' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-xs text-slate-600">Manage upcoming classroom batches and seats.</p>
                <button onClick={() => openBatch()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer">
                  <Plus className="w-4 h-4" /> Add Batch
                </button>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px]">
                    <tr>
                      <th className="px-4 py-3">Batch / Course</th>
                      <th className="px-4 py-3">Start</th>
                      <th className="px-4 py-3">Timing</th>
                      <th className="px-4 py-3">Seats</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {batches.map((b) => (
                      <tr key={b._id}>
                        <td className="px-4 py-3"><p className="font-semibold">{b.batchName}</p><p className="text-slate-500">{b.courseTitle}</p></td>
                        <td className="px-4 py-3">{b.startDate}</td>
                        <td className="px-4 py-3">{b.timing}</td>
                        <td className="px-4 py-3 font-semibold">{b.seatsAvailable}/{b.seatsTotal}</td>
                        <td className="px-4 py-3">{b.status}</td>
                        <td className="px-4 py-3 text-right space-x-3">
                          <button onClick={() => openBatch(b)} className="text-[#1D4ED8] font-semibold cursor-pointer">Edit</button>
                          <button onClick={() => onDelete('batches', b)} className="text-red-600 font-semibold cursor-pointer">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'programs' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-xs text-slate-600">Manage specialized training tracks.</p>
                <button onClick={() => openProgram()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer">
                  <Plus className="w-4 h-4" /> Add Program
                </button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {programs.map((p) => (
                  <div key={p._id} className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-orange-50 text-[#E85D22] text-[10px] font-semibold uppercase">{p.duration}</span>
                      <h3 className="text-sm font-semibold text-slate-900 mt-2">{p.title}</h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">{p.shortDescription}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between text-xs">
                      <Link to={`/training/programs/${p.slug}`} target="_blank" className="text-slate-500 hover:text-[#1D4ED8]">View &rarr;</Link>
                      <div className="space-x-3">
                        <button onClick={() => openProgram(p)} className="font-semibold text-[#1D4ED8] cursor-pointer">Edit</button>
                        <button onClick={() => onDelete('programs', p)} className="font-semibold text-red-600 cursor-pointer">Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'services' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-xs text-slate-600">Manage Core IT Services.</p>
                <button onClick={() => openService()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer">
                  <Plus className="w-4 h-4" /> Add IT Service
                </button>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {services.map((s) => (
                  <div key={s._id} className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="h-28 bg-slate-900 relative">
                        <img src={s.image} alt={s.title} className="w-full h-full object-cover opacity-85" />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/80 text-sky-300 text-[10px] font-semibold uppercase">{s.shortTag}</span>
                      </div>
                      <div className="p-4">
                        <h3 className="text-sm font-semibold text-slate-900">{s.title}</h3>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">{s.shortDescription}</p>
                      </div>
                    </div>
                    <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex justify-between text-xs">
                      <Link to={`/services/${s.slug}`} target="_blank" className="text-slate-500 hover:text-[#1D4ED8]">Preview &rarr;</Link>
                      <div className="space-x-3">
                        <button onClick={() => openService(s)} className="font-semibold text-[#1D4ED8] cursor-pointer">Edit</button>
                        <button onClick={() => onDelete('services', s)} className="font-semibold text-red-600 cursor-pointer">Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'blogs' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-xs text-slate-600">
                  Publish, edit, or delete dynamic blogs stored directly in the MongoDB <code>blogs</code> collection.
                </p>
                <button onClick={() => openBlog()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer">
                  <Plus className="w-4 h-4" /> Publish New Blog
                </button>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {blogs.map((bl) => (
                  <div key={bl._id} className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="h-32 bg-slate-900 relative">
                        <img src={bl.coverImage} alt={bl.title} className="w-full h-full object-cover" />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/80 text-sky-300 text-[10px] font-semibold uppercase">
                          {bl.category}
                        </span>
                        {bl.isActive === false && (
                          <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-amber-600 text-white text-[10px] font-semibold">
                            Draft
                          </span>
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="text-sm font-semibold text-slate-900 line-clamp-2">{bl.title}</h3>
                        <p className="text-[11px] text-slate-500 mt-0.5">/blogs/{bl.slug} &bull; {bl.readTime}</p>
                        <p className="text-xs text-slate-600 mt-2 line-clamp-2">{bl.excerpt}</p>
                      </div>
                    </div>
                    <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex justify-between text-xs">
                      <Link to={`/blogs/${bl.slug}`} target="_blank" className="text-slate-500 hover:text-[#1D4ED8]">Read &rarr;</Link>
                      <div className="space-x-3">
                        <button onClick={() => openBlog(bl)} className="font-semibold text-[#1D4ED8] cursor-pointer">Edit</button>
                        <button onClick={() => onDelete('blogs', bl)} className="font-semibold text-red-600 cursor-pointer">Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'projects' && (
            <div className="space-y-4">
              <div className="flex flex-wrap justify-between items-center gap-3">
                <p className="text-xs text-slate-600">
                  Showcase real student &amp; trainee projects on <code>/training/projects</code>.
                </p>
                <button
                  onClick={() => openProject()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Student Project
                </button>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {(settings.projects || []).map((pr, idx) => (
                  <div key={pr.id || idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="h-36 bg-slate-900 relative">
                        <img src={pr.image} alt={pr.title} className="w-full h-full object-cover" loading="lazy" />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/80 text-sky-300 text-[10px] font-semibold">
                          {pr.category}
                        </span>
                      </div>
                      <div className="p-4">
                        <h3 className="text-sm font-semibold text-slate-900 line-clamp-1">{pr.title}</h3>
                        <p className="text-[11px] text-slate-500 mt-0.5">{pr.studentBatch}</p>
                        <p className="text-xs text-slate-600 mt-2 line-clamp-2">{pr.description}</p>
                        <div className="flex flex-wrap gap-1 mt-2.5">
                          {(pr.technology || []).slice(0, 4).map((tech) => (
                            <span key={tech} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-medium text-slate-700">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex justify-between text-xs">
                      <Link to={`/training/projects/${pr.id}`} target="_blank" className="text-slate-500 hover:text-[#1D4ED8]">Preview &rarr;</Link>
                      <div className="space-x-3">
                        <button onClick={() => openProject(pr, idx)} className="font-semibold text-[#1D4ED8] cursor-pointer">Edit</button>
                        <button onClick={() => deleteSettingItem('projects', idx, pr.title)} className="font-semibold text-red-600 cursor-pointer">Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'testimonials' && (
            <div className="space-y-4">
              <div className="flex flex-wrap justify-between items-center gap-3">
                <p className="text-xs text-slate-600">
                  Manage verified student reviews &amp; placement outcomes displayed on the website.
                </p>
                <button
                  onClick={() => openTestimonial()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Student Review
                </button>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {(settings.testimonials || []).map((t, idx) => (
                  <div key={t.id || idx} className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 text-[#1D4ED8] flex items-center justify-center shrink-0">
                          <User className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-slate-900 truncate">{t.name}</h3>
                          <p className="text-[11px] text-slate-500 truncate">{t.course}</p>
                        </div>
                        <span className="ml-auto px-2 py-0.5 rounded bg-amber-50 text-amber-700 text-[11px] font-semibold">
                          &#9733; {t.rating || 5}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                      {(t.outcome || t.company) && (
                        <p className="text-[11px] font-medium text-emerald-700 mt-2.5">
                          {t.outcome}{t.company ? ` • ${t.company}` : ''}
                        </p>
                      )}
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex justify-end gap-3 text-xs">
                      <button onClick={() => openTestimonial(t, idx)} className="font-semibold text-[#1D4ED8] cursor-pointer">Edit</button>
                      <button onClick={() => deleteSettingItem('testimonials', idx, t.name)} className="font-semibold text-red-600 cursor-pointer">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div className="flex justify-between items-center">
                  <h2 className="text-sm font-semibold text-slate-900">Homepage Marquee Announcements</h2>
                  <button
                    type="button"
                    onClick={() => setSettings((s) => ({ ...s, marqueeUpdates: [...(s.marqueeUpdates || []), { text: 'New Batch Starting Soon!', isActive: true }] }))}
                    className="px-3 py-1 rounded border border-slate-300 text-xs font-semibold cursor-pointer"
                  >
                    + Add Line
                  </button>
                </div>
                {(settings.marqueeUpdates || []).map((m, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={m.isActive !== false}
                      onChange={(e) => {
                        const next = [...settings.marqueeUpdates];
                        next[i] = { ...next[i], isActive: e.target.checked };
                        setSettings({ ...settings, marqueeUpdates: next });
                      }}
                    />
                    <input
                      value={m.text}
                      onChange={(e) => {
                        const next = [...settings.marqueeUpdates];
                        next[i] = { ...next[i], text: e.target.value };
                        setSettings({ ...settings, marqueeUpdates: next });
                      }}
                      className={INP}
                    />
                    <button onClick={() => setSettings({ ...settings, marqueeUpdates: settings.marqueeUpdates.filter((_, idx) => idx !== i) })} className="text-red-600 cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div className="flex justify-between items-center">
                  <h2 className="text-sm font-semibold text-slate-900">Training Page Cards (/training)</h2>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((s) => ({
                        ...s,
                        trainingCards: [
                          ...(s.trainingCards || []),
                          { title: 'New Training Program', duration: '45 Days', fee: '₹4,000', tag: 'Practical Skills', description: '', points: ['Hands-on projects'], image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=700&h=420&fit=crop' },
                        ],
                      }))
                    }
                    className="px-3 py-1 rounded border border-slate-300 text-xs font-semibold cursor-pointer"
                  >
                    + Add Card
                  </button>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  {(settings.trainingCards || []).map((tc, i) => (
                    <div key={i} className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                      <div className="flex gap-2">
                        <input
                          value={tc.title || ''}
                          placeholder="Title"
                          onChange={(e) => {
                            const next = [...settings.trainingCards];
                            next[i] = { ...next[i], title: e.target.value };
                            setSettings({ ...settings, trainingCards: next });
                          }}
                          className={INP}
                        />
                        <input
                          value={tc.fee || ''}
                          placeholder="Fee"
                          onChange={(e) => {
                            const next = [...settings.trainingCards];
                            next[i] = { ...next[i], fee: e.target.value };
                            setSettings({ ...settings, trainingCards: next });
                          }}
                          className="w-24 px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                        />
                        <button onClick={() => setSettings({ ...settings, trainingCards: settings.trainingCards.filter((_, idx) => idx !== i) })} className="text-red-600 cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <input
                        value={tc.duration || ''}
                        placeholder="Duration (e.g. 45–50 Days)"
                        onChange={(e) => {
                          const next = [...settings.trainingCards];
                          next[i] = { ...next[i], duration: e.target.value };
                          setSettings({ ...settings, trainingCards: next });
                        }}
                        className={INP}
                      />
                      <div className="flex gap-2">
                        <input
                          value={tc.image || ''}
                          placeholder="Card Image URL"
                          onChange={(e) => {
                            const next = [...settings.trainingCards];
                            next[i] = { ...next[i], image: e.target.value };
                            setSettings({ ...settings, trainingCards: next });
                          }}
                          className={INP}
                        />
                        <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold cursor-pointer shrink-0">
                          <Upload className="w-3.5 h-3.5" /> Upload
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              onUpload(e, (url) => {
                                const next = [...settings.trainingCards];
                                next[i] = { ...next[i], image: url };
                                setSettings({ ...settings, trainingCards: next });
                              })
                            }
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div className="flex justify-between items-center">
                  <h2 className="text-sm font-semibold text-slate-900">General FAQs</h2>
                  <button
                    type="button"
                    onClick={() => setSettings((s) => ({ ...s, faqs: [...(s.faqs || []), { q: 'Question?', a: 'Answer...', category: 'general' }] }))}
                    className="px-3 py-1 rounded border border-slate-300 text-xs font-semibold cursor-pointer"
                  >
                    + Add FAQ
                  </button>
                </div>
                {(settings.faqs || []).map((f, i) => (
                  <div key={i} className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex gap-2">
                      <input
                        value={f.q || ''}
                        onChange={(e) => {
                          const next = [...settings.faqs];
                          next[i] = { ...next[i], q: e.target.value };
                          setSettings({ ...settings, faqs: next });
                        }}
                        className={INP}
                      />
                      <button onClick={() => setSettings({ ...settings, faqs: settings.faqs.filter((_, idx) => idx !== i) })} className="text-red-600 cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={f.a || ''}
                      onChange={(e) => {
                        const next = [...settings.faqs];
                        next[i] = { ...next[i], a: e.target.value };
                        setSettings({ ...settings, faqs: next });
                      }}
                      className={INP}
                    />
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">Footer Social Media Links</h2>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Update your official Instagram, LinkedIn, Facebook, YouTube, and X URLs (leave blank to hide an icon).
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    ['instagram', 'Instagram URL'],
                    ['linkedin', 'LinkedIn URL'],
                    ['facebook', 'Facebook URL'],
                    ['youtube', 'YouTube URL'],
                    ['twitter', 'X (Twitter) URL'],
                  ].map(([key, label]) => (
                    <div key={key}>
                      <label className="text-[11px] font-semibold text-slate-600 block mb-1">{label}</label>
                      <input
                        type="url"
                        placeholder="https://..."
                        value={settings.socialLinks?.[key] ?? ''}
                        onChange={(e) =>
                          setSettings((s) => ({
                            ...s,
                            socialLinks: { ...(s.socialLinks || {}), [key]: e.target.value },
                          }))
                        }
                        className={INP}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={onSaveSettings} disabled={busy} className="px-5 py-2.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer">
                Save All Site Settings
              </button>
            </div>
          )}

          {tab === 'seo' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-xs text-slate-600">Manage route-wise Meta Tags, Robots &amp; JSON-LD Schema.</p>
                <button onClick={() => openSeo()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer">
                  <Plus className="w-4 h-4" /> Add Route SEO
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {seoPages.map((p) => (
                  <div key={p._id} className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between mb-1.5">
                        <span className="px-2 py-0.5 rounded bg-blue-50 text-[#1D4ED8] font-mono text-[11px] font-semibold">{p.routePath}</span>
                        <span className="text-[10px] font-semibold uppercase text-slate-500">Priority {p.priority} &bull; {p.robots}</span>
                      </div>
                      <div className="mt-2 p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                        <p className="text-[13px] font-medium text-[#1a0dab] truncate">{p.metaTitle}</p>
                        <p className="text-[11px] text-emerald-700 truncate">https://training.progixtechnology.com{p.routePath}</p>
                        <p className="text-[11px] text-slate-600 line-clamp-2 mt-0.5">{p.metaDescription}</p>
                      </div>
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-100 flex justify-end gap-3 text-xs">
                      <button onClick={() => openSeo(p)} className="font-semibold text-[#1D4ED8] cursor-pointer">Edit SEO</button>
                      <button onClick={() => onDelete('seo-pages', p)} className="font-semibold text-red-600 cursor-pointer">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-sm font-semibold uppercase">
                {modal.kind === 'password'
                  ? 'Change Admin Password'
                  : `${modal.isNew ? 'Create' : 'Edit'} ${modal.kind}`}
              </h2>
              <button onClick={() => setModal(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={onSaveModal} className="p-6 overflow-y-auto space-y-3.5 text-xs">
              {modal.kind === 'course' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div><label className="font-semibold block mb-1">Title *</label><input required value={modal.data.title} onChange={(e) => { setField('title', e.target.value); if (modal.isNew) setField('slug', slugify(e.target.value)); }} className={INP} /></div>
                    <div><label className="font-semibold block mb-1">Slug *</label><input required value={modal.data.slug} onChange={(e) => setField('slug', slugify(e.target.value))} className={INP} /></div>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div>
                      <label className="font-semibold block mb-1">Category</label>
                      <select value={modal.data.category} onChange={(e) => setField('category', e.target.value)} className={INP}>
                        <option value="web-development">Web Development</option>
                        <option value="programming">Programming &amp; Backend</option>
                        <option value="mobile-development">Mobile Development</option>
                        <option value="data-ai">Data Science &amp; AI / ML</option>
                        <option value="digital-marketing">Digital Marketing</option>
                        <option value="designing">UI/UX Designing</option>
                        <option value="career-tracks">Career &amp; Skill Labs</option>
                      </select>
                    </div>
                    <div><label className="font-semibold block mb-1">Duration</label><input required value={modal.data.duration} onChange={(e) => setField('duration', e.target.value)} className={INP} /></div>
                    <div><label className="font-semibold block mb-1">Level</label><input value={modal.data.level} onChange={(e) => setField('level', e.target.value)} className={INP} /></div>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Thumbnail URL / Upload</label>
                    <div className="flex gap-2">
                      <input required value={modal.data.thumbnail} onChange={(e) => setField('thumbnail', e.target.value)} className={INP} />
                      <label className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-100 border border-slate-300 font-semibold cursor-pointer shrink-0">
                        <Upload className="w-3.5 h-3.5" /> Upload
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => onUpload(e, (u) => setField('thumbnail', u))} />
                      </label>
                    </div>
                  </div>
                  <div><label className="font-semibold block mb-1">Short Description *</label><textarea required rows={2} value={modal.data.shortDescription} onChange={(e) => setField('shortDescription', e.target.value)} className={INP} /></div>
                  <div><label className="font-semibold block mb-1">Full Description *</label><textarea required rows={3} value={modal.data.description} onChange={(e) => setField('description', e.target.value)} className={INP} /></div>
                  <div><label className="font-semibold block mb-1">Skills (comma separated)</label><input value={modal.data.skillsText} onChange={(e) => setField('skillsText', e.target.value)} className={INP} /></div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div><label className="font-semibold block mb-1">Practical Projects (comma separated)</label><input value={modal.data.projectsText} onChange={(e) => setField('projectsText', e.target.value)} className={INP} /></div>
                    <div><label className="font-semibold block mb-1">Career Paths (comma separated)</label><input value={modal.data.careerPathsText} onChange={(e) => setField('careerPathsText', e.target.value)} className={INP} /></div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-800 uppercase text-[11px]">Syllabus Modules</span>
                      <button
                        type="button"
                        onClick={() =>
                          setField('syllabus', [
                            ...(modal.data.syllabus || []),
                            {
                              module: `Module ${(modal.data.syllabus || []).length + 1}`,
                              title: '',
                              topicsText: '',
                            },
                          ])
                        }
                        className="px-2.5 py-1 rounded border border-slate-300 bg-white text-[11px] font-semibold cursor-pointer"
                      >
                        + Add Module
                      </button>
                    </div>
                    {(modal.data.syllabus || []).map((mod, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-white border border-slate-200 space-y-2">
                        <div className="flex gap-2 items-center">
                          <input
                            placeholder="Module 1"
                            value={mod.module || ''}
                            onChange={(e) => {
                              const next = [...(modal.data.syllabus || [])];
                              next[idx] = { ...next[idx], module: e.target.value };
                              setField('syllabus', next);
                            }}
                            className="w-24 px-2 py-1.5 rounded-lg border border-slate-300 text-xs"
                          />
                          <input
                            placeholder="Module Title *"
                            value={mod.title || ''}
                            onChange={(e) => {
                              const next = [...(modal.data.syllabus || [])];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setField('syllabus', next);
                            }}
                            className={INP}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setField(
                                'syllabus',
                                (modal.data.syllabus || []).filter((_, i) => i !== idx)
                              )
                            }
                            className="text-red-600 cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <input
                          placeholder="Topics (comma separated)"
                          value={mod.topicsText ?? (mod.topics || []).join(', ')}
                          onChange={(e) => {
                            const next = [...(modal.data.syllabus || [])];
                            next[idx] = { ...next[idx], topicsText: e.target.value };
                            setField('syllabus', next);
                          }}
                          className={INP}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-800 uppercase text-[11px]">Course FAQs</span>
                      <button
                        type="button"
                        onClick={() =>
                          setField('faqs', [...(modal.data.faqs || []), { q: '', a: '' }])
                        }
                        className="px-2.5 py-1 rounded border border-slate-300 bg-white text-[11px] font-semibold cursor-pointer"
                      >
                        + Add FAQ
                      </button>
                    </div>
                    {(modal.data.faqs || []).map((fq, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1.5">
                        <div className="flex gap-2 items-center">
                          <input
                            placeholder="Question"
                            value={fq.q || ''}
                            onChange={(e) => {
                              const next = [...(modal.data.faqs || [])];
                              next[idx] = { ...next[idx], q: e.target.value };
                              setField('faqs', next);
                            }}
                            className={INP}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setField(
                                'faqs',
                                (modal.data.faqs || []).filter((_, i) => i !== idx)
                              )
                            }
                            className="text-red-600 cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <input
                          placeholder="Answer"
                          value={fq.a || ''}
                          onChange={(e) => {
                            const next = [...(modal.data.faqs || [])];
                            next[idx] = { ...next[idx], a: e.target.value };
                            setField('faqs', next);
                          }}
                          className={INP}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-200 space-y-2">
                    <p className="font-semibold text-[#1D4ED8] uppercase text-[11px]">Course SEO</p>
                    <input placeholder="SEO Meta Title" value={modal.data.seoMetaTitle} onChange={(e) => setField('seoMetaTitle', e.target.value)} className={INP} />
                    <textarea rows={2} placeholder="SEO Meta Description" value={modal.data.seoMetaDescription} onChange={(e) => setField('seoMetaDescription', e.target.value)} className={INP} />
                  </div>
                </>
              )}

              {modal.kind === 'batch' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold block mb-1">Course</label>
                      <select value={modal.data.courseSlug} onChange={(e) => setField('courseSlug', e.target.value)} className={INP}>
                        {courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
                      </select>
                    </div>
                    <div><label className="font-semibold block mb-1">Batch Name *</label><input required value={modal.data.batchName} onChange={(e) => setField('batchName', e.target.value)} className={INP} /></div>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div><label className="font-semibold block mb-1">Start Date</label><input type="date" required value={modal.data.startDate} onChange={(e) => setField('startDate', e.target.value)} className={INP} /></div>
                    <div><label className="font-semibold block mb-1">Timing</label><input required value={modal.data.timing} onChange={(e) => setField('timing', e.target.value)} className={INP} /></div>
                    <div><label className="font-semibold block mb-1">Duration</label><input required value={modal.data.duration} onChange={(e) => setField('duration', e.target.value)} className={INP} /></div>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div><label className="font-semibold block mb-1">Total Seats</label><input type="number" value={modal.data.seatsTotal} onChange={(e) => setField('seatsTotal', e.target.value)} className={INP} /></div>
                    <div><label className="font-semibold block mb-1">Available Seats</label><input type="number" value={modal.data.seatsAvailable} onChange={(e) => setField('seatsAvailable', e.target.value)} className={INP} /></div>
                    <div>
                      <label className="font-semibold block mb-1">Status</label>
                      <select value={modal.data.status} onChange={(e) => setField('status', e.target.value)} className={INP}>
                        {['Upcoming', 'Ongoing', 'Filling Fast', 'Full'].map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                </>
              )}

              {modal.kind === 'program' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div><label className="font-semibold block mb-1">Program Title *</label><input required value={modal.data.title} onChange={(e) => { setField('title', e.target.value); if (modal.isNew) setField('slug', slugify(e.target.value)); }} className={INP} /></div>
                    <div><label className="font-semibold block mb-1">Duration *</label><input required value={modal.data.duration} onChange={(e) => setField('duration', e.target.value)} className={INP} /></div>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Cover Image</label>
                    <div className="flex gap-2">
                      <input required value={modal.data.image} onChange={(e) => setField('image', e.target.value)} className={INP} />
                      <label className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-100 border border-slate-300 font-semibold cursor-pointer shrink-0">
                        <Upload className="w-3.5 h-3.5" /> Upload
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => onUpload(e, (u) => setField('image', u))} />
                      </label>
                    </div>
                  </div>
                  <div><label className="font-semibold block mb-1">Short Description *</label><textarea required rows={2} value={modal.data.shortDescription} onChange={(e) => setField('shortDescription', e.target.value)} className={INP} /></div>
                  <div><label className="font-semibold block mb-1">Full Description *</label><textarea required rows={3} value={modal.data.description} onChange={(e) => setField('description', e.target.value)} className={INP} /></div>
                  <div><label className="font-semibold block mb-1">Technologies (comma separated)</label><input value={modal.data.technologiesText} onChange={(e) => setField('technologiesText', e.target.value)} className={INP} /></div>
                </>
              )}

              {modal.kind === 'service' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div><label className="font-semibold block mb-1">Service Title *</label><input required value={modal.data.title} onChange={(e) => { setField('title', e.target.value); if (modal.isNew) setField('slug', slugify(e.target.value)); }} className={INP} /></div>
                    <div><label className="font-semibold block mb-1">Top Strip Tag *</label><input required value={modal.data.shortTag} onChange={(e) => setField('shortTag', e.target.value)} className={INP} /></div>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Cover Image</label>
                    <div className="flex gap-2">
                      <input required value={modal.data.image} onChange={(e) => setField('image', e.target.value)} className={INP} />
                      <label className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-100 border border-slate-300 font-semibold cursor-pointer shrink-0">
                        <Upload className="w-3.5 h-3.5" /> Upload
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => onUpload(e, (u) => setField('image', u))} />
                      </label>
                    </div>
                  </div>
                  <div><label className="font-semibold block mb-1">Card Description *</label><textarea required rows={2} value={modal.data.shortDescription} onChange={(e) => setField('shortDescription', e.target.value)} className={INP} /></div>
                  <div><label className="font-semibold block mb-1">Hero Description *</label><textarea required rows={3} value={modal.data.heroDescription} onChange={(e) => setField('heroDescription', e.target.value)} className={INP} /></div>
                  <div><label className="font-semibold block mb-1">Deliverables (one per line)</label><textarea rows={3} value={modal.data.deliverablesText} onChange={(e) => setField('deliverablesText', e.target.value)} className={INP} /></div>
                </>
              )}

              {modal.kind === 'blog' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div><label className="font-semibold block mb-1">Blog Title *</label><input required value={modal.data.title} onChange={(e) => { setField('title', e.target.value); if (modal.isNew) setField('slug', slugify(e.target.value)); }} className={INP} /></div>
                    <div><label className="font-semibold block mb-1">URL Slug *</label><input required value={modal.data.slug} onChange={(e) => setField('slug', slugify(e.target.value))} className={INP} /></div>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div><label className="font-semibold block mb-1">Category</label><input required value={modal.data.category} onChange={(e) => setField('category', e.target.value)} className={INP} /></div>
                    <div><label className="font-semibold block mb-1">Author</label><input value={modal.data.author} onChange={(e) => setField('author', e.target.value)} className={INP} /></div>
                    <div><label className="font-semibold block mb-1">Read Time</label><input value={modal.data.readTime} onChange={(e) => setField('readTime', e.target.value)} className={INP} /></div>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Cover Image URL / Upload *</label>
                    <div className="flex gap-2">
                      <input required value={modal.data.coverImage} onChange={(e) => setField('coverImage', e.target.value)} className={INP} />
                      <label className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-100 border border-slate-300 font-semibold cursor-pointer shrink-0">
                        <Upload className="w-3.5 h-3.5" /> Upload
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => onUpload(e, (u) => setField('coverImage', u))} />
                      </label>
                    </div>
                  </div>
                  <div><label className="font-semibold block mb-1">Short Excerpt / Summary *</label><textarea required rows={2} value={modal.data.excerpt} onChange={(e) => setField('excerpt', e.target.value)} className={INP} /></div>
                  <div>
                    <label className="font-semibold flex flex-wrap justify-between gap-1 mb-1">
                      <span>Full Article Content *</span>
                      <span className="text-slate-400 font-normal">Supports: ## Section, ### Subhead, - Bullet, &gt; Quote, **bold**, `code`</span>
                    </label>
                    <textarea required rows={9} value={modal.data.content} onChange={(e) => setField('content', e.target.value)} className={INP} />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 items-center">
                    <div><label className="font-semibold block mb-1">Tags (comma separated)</label><input value={modal.data.tagsText} onChange={(e) => setField('tagsText', e.target.value)} className={INP} /></div>
                    <label className="inline-flex items-center gap-2 pt-4 font-semibold cursor-pointer">
                      <input type="checkbox" checked={modal.data.isActive !== false} onChange={(e) => setField('isActive', e.target.checked)} />
                      <span>Published (Visible on /blogs)</span>
                    </label>
                  </div>
                  <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-200 space-y-2">
                    <p className="font-semibold text-[#1D4ED8] uppercase text-[11px]">Blog SEO Settings</p>
                    <input placeholder="SEO Meta Title" value={modal.data.seoMetaTitle} onChange={(e) => setField('seoMetaTitle', e.target.value)} className={INP} />
                    <textarea rows={2} placeholder="SEO Meta Description" value={modal.data.seoMetaDescription} onChange={(e) => setField('seoMetaDescription', e.target.value)} className={INP} />
                  </div>
                </>
              )}

              {modal.kind === 'seo' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div><label className="font-semibold block mb-1">Route Path *</label><input required value={modal.data.routePath} onChange={(e) => setField('routePath', e.target.value)} className={INP} /></div>
                    <div><label className="font-semibold block mb-1">Page Name *</label><input required value={modal.data.pageName} onChange={(e) => setField('pageName', e.target.value)} className={INP} /></div>
                  </div>
                  <div><label className="font-semibold block mb-1">Meta Title *</label><input required value={modal.data.metaTitle} onChange={(e) => setField('metaTitle', e.target.value)} className={INP} /></div>
                  <div><label className="font-semibold block mb-1">Meta Description *</label><textarea required rows={3} value={modal.data.metaDescription} onChange={(e) => setField('metaDescription', e.target.value)} className={INP} /></div>
                  <div><label className="font-semibold block mb-1">Focus Keywords (comma separated)</label><input value={modal.data.keywordsText} onChange={(e) => setField('keywordsText', e.target.value)} className={INP} /></div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div>
                      <label className="font-semibold block mb-1">Robots</label>
                      <select value={modal.data.robots} onChange={(e) => setField('robots', e.target.value)} className={INP}>
                        <option value="index, follow">index, follow</option>
                        <option value="noindex, nofollow">noindex, nofollow</option>
                      </select>
                    </div>
                    <div><label className="font-semibold block mb-1">Priority</label><input type="number" step="0.1" min="0.1" max="1.0" value={modal.data.priority} onChange={(e) => setField('priority', e.target.value)} className={INP} /></div>
                    <div>
                      <label className="font-semibold block mb-1">Change Freq</label>
                      <select value={modal.data.changefreq} onChange={(e) => setField('changefreq', e.target.value)} className={INP}>
                        {['daily', 'weekly', 'monthly'].map((f) => <option key={f} value={f}>{f}</option>)}
                      </select>
                    </div>
                  </div>
                  <div><label className="font-semibold block mb-1">Custom JSON-LD (Optional)</label><textarea rows={2} value={modal.data.schemaJsonLd || ''} onChange={(e) => setField('schemaJsonLd', e.target.value)} className={INP} /></div>
                </>
              )}

              {modal.kind === 'lead' && (
                <>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                    <p className="font-semibold">{modal.data.name} ({modal.data.phone})</p>
                    <p className="text-slate-600 mt-0.5">{modal.data.message}</p>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Status</label>
                    <select value={modal.data.status || 'New'} onChange={(e) => setField('status', e.target.value)} className={INP}>
                      {['New', 'Contacted', 'Demo Scheduled', 'Enrolled', 'Closed'].map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div><label className="font-semibold block mb-1">Counsellor Notes</label><textarea rows={3} value={modal.data.adminNotes || ''} onChange={(e) => setField('adminNotes', e.target.value)} className={INP} /></div>
                </>
              )}

              {modal.kind === 'project' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold block mb-1">Project Title *</label>
                      <input required value={modal.data.title} onChange={(e) => setField('title', e.target.value)} className={INP} />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Category *</label>
                      <select value={modal.data.category} onChange={(e) => setField('category', e.target.value)} className={INP}>
                        {projectCategories.filter((c) => c !== 'All').map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold block mb-1">Student / Batch Label</label>
                      <input value={modal.data.studentBatch} onChange={(e) => setField('studentBatch', e.target.value)} placeholder="e.g. MERN Stack - 2026 Batch" className={INP} />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Project Screenshot / Upload *</label>
                      <div className="flex gap-2">
                        <input required value={modal.data.image} onChange={(e) => setField('image', e.target.value)} className={INP} />
                        <label className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-100 border border-slate-300 font-semibold cursor-pointer shrink-0">
                          <Upload className="w-3.5 h-3.5" /> Upload
                          <input type="file" accept="image/*" className="hidden" onChange={(e) => onUpload(e, (u) => setField('image', u))} />
                        </label>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Project Description *</label>
                    <textarea required rows={3} value={modal.data.description} onChange={(e) => setField('description', e.target.value)} className={INP} />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold block mb-1">Technologies (comma separated)</label>
                      <input value={modal.data.technologyText} onChange={(e) => setField('technologyText', e.target.value)} className={INP} />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Key Features (comma separated)</label>
                      <input value={modal.data.featuresText} onChange={(e) => setField('featuresText', e.target.value)} className={INP} />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold block mb-1">Live Demo URL (Optional)</label>
                      <input value={modal.data.liveDemo} onChange={(e) => setField('liveDemo', e.target.value)} className={INP} />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">GitHub URL (Optional)</label>
                      <input value={modal.data.github} onChange={(e) => setField('github', e.target.value)} className={INP} />
                    </div>
                  </div>
                </>
              )}

              {modal.kind === 'testimonial' && (
                <>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div>
                      <label className="font-semibold block mb-1">Student Name *</label>
                      <input required value={modal.data.name} onChange={(e) => setField('name', e.target.value)} className={INP} />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Course Completed *</label>
                      <input required value={modal.data.course} onChange={(e) => setField('course', e.target.value)} className={INP} />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Rating (1–5)</label>
                      <select value={modal.data.rating || 5} onChange={(e) => setField('rating', Number(e.target.value))} className={INP}>
                        {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div>
                      <label className="font-semibold block mb-1">Batch</label>
                      <input value={modal.data.batch} onChange={(e) => setField('batch', e.target.value)} className={INP} />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Career Outcome</label>
                      <input value={modal.data.outcome} onChange={(e) => setField('outcome', e.target.value)} placeholder="Placed as Full-Stack Developer" className={INP} />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Company</label>
                      <input value={modal.data.company} onChange={(e) => setField('company', e.target.value)} className={INP} />
                    </div>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Student Review Text *</label>
                    <textarea required rows={3} value={modal.data.text} onChange={(e) => setField('text', e.target.value)} className={INP} />
                  </div>
                </>
              )}

              {modal.kind === 'password' && (
                <>
                  <div className="p-3 rounded-lg bg-blue-50/70 border border-blue-200 text-slate-700">
                    Updating password for <strong>{adminUser?.email}</strong> (encrypted with 12-round bcrypt salt).
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Current Password *</label>
                    <input
                      type="password"
                      required
                      value={modal.data.currentPassword}
                      onChange={(e) => setField('currentPassword', e.target.value)}
                      className={INP}
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold block mb-1">New Password (min 8 chars) *</label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={modal.data.newPassword}
                        onChange={(e) => setField('newPassword', e.target.value)}
                        className={INP}
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Confirm New Password *</label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={modal.data.confirmPassword}
                        onChange={(e) => setField('confirmPassword', e.target.value)}
                        className={INP}
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-2">
                <button type="button" onClick={() => setModal(null)} className="px-4 py-2 rounded-lg border border-slate-300 font-semibold cursor-pointer">Cancel</button>
                <button type="submit" disabled={busy} className="px-5 py-2 rounded-lg bg-[#1D4ED8] text-white font-semibold cursor-pointer disabled:opacity-60">
                  {busy ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
