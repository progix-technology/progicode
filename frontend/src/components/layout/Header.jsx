import { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Layers,
  Clock,
  ArrowRight,
  FileText,
  BadgeCheck,
  PencilLine,
  Briefcase,
  Globe,
  Smartphone,
} from 'lucide-react';
import { Button } from '../common';
import progicodeLogo from '../../assets/progicode-logo.png';
import { useCms } from '../../context/CmsContext';
import { apiService } from '../../utils/api';

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';
const menuCacheKey = 'progicode-public-menu-v1';
function validMenu(data) {
  return [data?.courses, data?.programs].every(list => Array.isArray(list) && list.every(
    item => typeof item?.title === 'string' && typeof item.slug === 'string' &&
      /^[a-z0-9-]+$/.test(item.slug) && [item.duration, item.shortDescription].every(v => v == null || typeof v === 'string')
  ));
}

function readMenu() {
  try {
    const cached = JSON.parse(localStorage.getItem(menuCacheKey));
    if (cached?.expires > Date.now() && validMenu(cached.data)) return cached.data;
  } catch { /* Storage may be unavailable. */ }
  return null;
}

let pendingMenu;
function fetchMenu() {
  pendingMenu ??= apiService.getCatalogMenu().then(({ data }) => {
    if (!validMenu(data)) throw new Error('Invalid catalog menu');
    try {
      localStorage.setItem(menuCacheKey, JSON.stringify({ data, expires: Date.now() + 3600000 }));
    } catch { /* The in-memory menu still works. */ }
    return data;
  }).finally(() => { pendingMenu = undefined; });
  return pendingMenu;
}

const courseLogoMap = {
  'launchpad-campus-to-career': `${DEVICON_BASE}/vscode/vscode-original.svg`,
  'skillx-labs': `${DEVICON_BASE}/github/github-original.svg`,
  'mern-stack-development': `${DEVICON_BASE}/react/react-original.svg`,
  'python-stack': `${DEVICON_BASE}/python/python-original.svg`,
  'php-laravel': `${DEVICON_BASE}/laravel/laravel-original.svg`,
  'java-development': `${DEVICON_BASE}/java/java-original.svg`,
  'aspnet-core': `${DEVICON_BASE}/dotnetcore/dotnetcore-original.svg`,
  'advanced-javascript': `${DEVICON_BASE}/javascript/javascript-original.svg`,
  'web-designing': `${DEVICON_BASE}/html5/html5-original.svg`,
  'programming-and-frameworks': `${DEVICON_BASE}/cplusplus/cplusplus-original.svg`,
  'flutter-app-development': `${DEVICON_BASE}/flutter/flutter-original.svg`,
  'android-app-development': `${DEVICON_BASE}/android/android-original.svg`,
  'data-science': `${DEVICON_BASE}/pandas/pandas-original.svg`,
  'ai-ml': `${DEVICON_BASE}/tensorflow/tensorflow-original.svg`,
  'uiux-designing': `${DEVICON_BASE}/figma/figma-original.svg`,
  'digital-marketing': `${DEVICON_BASE}/google/google-original.svg`,
};

const programLogoMap = {
  'fullstack-bootcamp': `${DEVICON_BASE}/javascript/javascript-original.svg`,
  'job-ready-training': `${DEVICON_BASE}/python/python-original.svg`,
  'industrial-training': `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
  'professional-training': `${DEVICON_BASE}/react/react-original.svg`,
  'final-year-training': `${DEVICON_BASE}/git/git-original.svg`,
};

const megaMenuCategories = [
  {
    id: 'web-development',
    label: 'Web Development',
    subtitle: 'MERN Stack, Laravel, ASP.NET Core, JS & Web Designing',
    iconSrc: `${DEVICON_BASE}/react/react-original.svg`,
    type: 'course',
  },
  {
    id: 'programming',
    label: 'Programming & Backend',
    subtitle: 'Python Stack, Core/Advanced Java & Frameworks',
    iconSrc: `${DEVICON_BASE}/python/python-original.svg`,
    type: 'course',
  },
  {
    id: 'mobile-development',
    label: 'Mobile App Development',
    subtitle: 'Flutter & Native Android Application Architecture',
    iconSrc: `${DEVICON_BASE}/flutter/flutter-original.svg`,
    type: 'course',
  },
  {
    id: 'data-ai',
    label: 'Data Science & AI / ML',
    subtitle: 'Data Analytics, Machine Learning & GenAI Workflows',
    iconSrc: `${DEVICON_BASE}/tensorflow/tensorflow-original.svg`,
    type: 'course',
  },
  {
    id: 'designing',
    label: 'UI/UX Designing',
    subtitle: 'Figma, Wireframing, Prototyping & Design Systems',
    iconSrc: `${DEVICON_BASE}/figma/figma-original.svg`,
    type: 'course',
  },
  {
    id: 'digital-marketing',
    label: 'Digital Marketing',
    subtitle: 'SEO, Google Ads (PPC), Meta Ads & Analytics',
    iconSrc: `${DEVICON_BASE}/google/google-original.svg`,
    type: 'course',
  },
  {
    id: 'career-tracks',
    label: 'Launchpad & SkillX Labs',
    subtitle: 'Campus-to-Career & Startup Problem-Solving Labs',
    iconSrc: `${DEVICON_BASE}/vscode/vscode-original.svg`,
    type: 'course',
  },
  {
    id: 'training-programs',
    label: 'Training Programs',
    subtitle: 'Bootcamp, Job-Ready, Industrial & Apprenticeship Tracks',
    iconSrc: `${DEVICON_BASE}/git/git-original.svg`,
    type: 'program',
  },
];

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/training/about' },
  { label: 'IT Services', href: '/services' },
  {
    label: 'Our Courses',
    href: '/training/courses',
    isMegaMenu: true,
    dropdown: [
      { label: 'All Courses', href: '/training/courses' },
      { label: 'All Training Programs', href: '/training/programs' },
      { label: 'Full-Stack Bootcamp Training', href: '/training/programs/fullstack-bootcamp' },
      { label: 'Job-Ready Office Training', href: '/training/programs/job-ready-training' },
      { label: 'Industrial Training', href: '/training/programs/industrial-training' },
      { label: 'Professional Training', href: '/training' },
      { label: 'Student Projects', href: '/training/projects' },
      { label: 'Book Free Offline Demo', href: '/training/book-demo' },
    ],
  },
  { label: 'Training', href: '/training' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Contact', href: '/training/contact' },
];

export default function Header() {
  const { courses: fullCourses, programs: fullPrograms, catalogStatus } = useCms();
  const [menu, setMenu] = useState(readMenu);
  const [menuAttempt, setMenuAttempt] = useState(0);
  const [menuLoading, setMenuLoading] = useState(true);
  useEffect(() => {
    let active = true;
    fetchMenu().then(data => { if (active) setMenu(data); })
      .catch(() => {})
      .finally(() => { if (active) setMenuLoading(false); });
    return () => { active = false; };
  }, [menuAttempt]);
  const courses = catalogStatus.course === 'ready' ? fullCourses : menu?.courses ?? fullCourses;
  const trainingPrograms = catalogStatus.program === 'ready' ? fullPrograms : menu?.programs ?? fullPrograms;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [activeMegaCat, setActiveMegaCat] = useState(megaMenuCategories[0].id);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const handleDropdownClick = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const isActive = (href) => {
    if (href.startsWith('http')) return false;
    if (href === '/') return location.pathname === '/';
    if (href === '/training') {
      return location.pathname === '/training' || location.pathname === '/training/apprenticeship';
    }
    return location.pathname === href || location.pathname.startsWith(href + '/');
  };

  const activeCategoryObj = useMemo(
    () => megaMenuCategories.find((c) => c.id === activeMegaCat) || megaMenuCategories[0],
    [activeMegaCat]
  );

  const activeCategoryItems = useMemo(() => {
    if (activeCategoryObj.type === 'program') {
      return trainingPrograms.map((p) => ({
        title: p.title,
        description: p.shortDescription,
        duration: p.duration,
        href: `/training/programs/${p.slug}`,
        logo: programLogoMap[p.slug] || `${DEVICON_BASE}/vscode/vscode-original.svg`,
      }));
    }
    return courses
      .filter((c) => c.category === activeCategoryObj.id)
      .map((c) => ({
        title: c.title,
        description: c.shortDescription,
        duration: c.duration,
        level: c.level,
        href: `/training/courses/${c.slug}`,
        logo: courseLogoMap[c.slug] || activeCategoryObj.iconSrc,
      }));
  }, [activeCategoryObj, courses, trainingPrograms]);

  const status = menu ? 'ready' : menuLoading ? 'loading' : catalogStatus[activeCategoryObj.type];
  const emptyCatalog = <div role="status" className="py-2 text-sm text-slate-600">
    {status === 'loading' ? <>
      <span className="sr-only">Loading {activeCategoryObj.label} listings…</span>
      <div aria-hidden="true" className="space-y-2">
        {[1, 2, 3].map(row => (
          <div key={row} className="catalog-shimmer relative overflow-hidden flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="h-9 w-9 shrink-0 rounded-lg bg-slate-200" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-1/2 rounded bg-slate-200" />
              <div className="h-2 w-4/5 rounded bg-slate-200" />
            </div>
          </div>
        ))}
      </div>
    </> : status === 'error' ? (
      <>Catalog unavailable. <button type="button" className="underline" onClick={() => { setMenuLoading(true); setMenuAttempt(n => n + 1); }}>Try again</button></>
    ) : 'No active listings in this category.'}
  </div>;

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b border-slate-200/80 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-nav' : 'bg-white'}`}>
      {/* Top Corporate Action Header Bar */}
      <div className="hidden md:block bg-[#07263D] text-white border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-1.5 flex items-center justify-between gap-4 text-xs">
          {/* Left Quick Info & Brochure Links */}
          <div className="flex items-center flex-wrap gap-x-5 gap-y-1">
            <a
              href="tel:+918953208952"
              className="inline-flex items-center gap-1.5 font-semibold text-[#F97316] hover:text-orange-300 transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5" />
              +91 89532 08952
            </a>
            <Link
              to="/training/about"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-400" />
              Company Profile
            </Link>
            <Link
              to="/training/courses"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-400" />
              Training Courses
            </Link>
            <Link
              to="/training"
              className="hidden xl:inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-400" />
              Training Programs
            </Link>
          </div>

          {/* Right Colored Action Buttons Strip */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/training/book-demo"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#546775] hover:bg-[#465763] text-white font-medium rounded-xs border border-white/15 transition-colors whitespace-nowrap"
            >
              <BadgeCheck className="w-3.5 h-3.5" />
              Free Offline Demo
            </Link>
            <Link
              to="/training#apply"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D95B26] hover:bg-[#C04D1C] text-white font-medium rounded-xs border border-white/15 transition-colors whitespace-nowrap"
            >
              <PencilLine className="w-3.5 h-3.5" />
              Register For Training
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#10B954] hover:bg-[#0D9F47] text-white font-medium rounded-xs border border-white/15 transition-colors whitespace-nowrap"
            >
              <Briefcase className="w-3.5 h-3.5" />
              IT Services
            </Link>
            <a
              href="https://progixtechnology.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0071B2] hover:bg-[#005E94] text-white font-medium rounded-xs border border-white/15 transition-colors whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5" />
              Development Website
            </a>
          </div>
        </div>
      </div>

      <nav className="relative max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center hover:opacity-90 transition-opacity shrink-0 py-1"
            aria-label="ProgiCode Training & Development - Home"
          >
            <img
              src={progicodeLogo}
              alt="ProgiCode Training & Development"
              className="h-10 sm:h-11 lg:h-12 w-auto object-contain mix-blend-multiply"
            />
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => item.dropdown && setOpenDropdown(index)}
                onMouseLeave={() => item.dropdown && setOpenDropdown(null)}
              >
                {item.isMegaMenu ? (
                  <>
                    <button
                      type="button"
                      className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-full border transition-all duration-200 cursor-pointer ${
                        openDropdown === index ||
                        isActive(item.href) ||
                        location.pathname.startsWith('/training/programs') ||
                        location.pathname.startsWith('/training/projects')
                          ? 'text-progix-purple bg-blue-50 border-blue-200'
                          : 'text-slate-700 border-transparent hover:text-progix-navy hover:bg-slate-100'
                      }`}
                      onClick={() => handleDropdownClick(index)}
                      aria-expanded={openDropdown === index}
                      aria-haspopup="true"
                    >
                      {item.label}
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openDropdown === index ? 'rotate-180' : ''}`} />
                    </button>

                    {/* 2-Column Mega Menu Dropdown with Official Devicon Tech Logos */}
                    {openDropdown === index && (
                      <div
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[690px] lg:w-[770px] animate-fade-in z-50"
                        role="menu"
                      >
                        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden grid grid-cols-12">
                          {/* Left Column: All Courses + Categories */}
                          <div className="col-span-5 bg-slate-50/70 border-r border-slate-200 p-4 flex flex-col">
                            <Link
                              to="/training/courses"
                              onClick={() => setOpenDropdown(null)}
                              className="w-full py-2.5 px-4 mb-5 rounded-full border border-progix-purple text-progix-purple bg-white hover:bg-blue-50 text-sm font-medium text-center transition-colors"
                            >
                              All Courses
                            </Link>

                            <p className="text-xs font-semibold text-slate-900 px-2 mb-2.5">
                              Course Categories
                            </p>

                            <div className="space-y-1 flex-1">
                              {megaMenuCategories.map((cat) => {
                                const isSelected = activeMegaCat === cat.id;
                                return (
                                  <button
                                    key={cat.id}
                                    type="button"
                                    onMouseEnter={() => setActiveMegaCat(cat.id)}
                                    onClick={() => setActiveMegaCat(cat.id)}
                                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm font-medium transition-all cursor-pointer ${
                                      isSelected
                                        ? 'bg-progix-purple text-white shadow-sm'
                                        : 'text-slate-700 hover:bg-slate-200/60 hover:text-slate-900'
                                    }`}
                                  >
                                    <span
                                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 p-1 ${
                                        isSelected ? 'bg-white' : 'bg-white border border-slate-200/80'
                                      }`}
                                    >
                                      <img
                                        src={cat.iconSrc}
                                        alt=""
                                        className="w-full h-full object-contain"
                                        loading="lazy"
                                      />
                                    </span>
                                    <span className="truncate">{cat.label}</span>
                                  </button>
                                );
                              })}
                            </div>

                            <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between px-2 text-xs">
                              <Link
                                to="/training/projects"
                                onClick={() => setOpenDropdown(null)}
                                className="text-slate-600 hover:text-progix-purple font-medium"
                              >
                                Student Projects
                              </Link>
                              <Link
                                to="/training/book-demo"
                                onClick={() => setOpenDropdown(null)}
                                className="text-slate-600 hover:text-progix-purple font-medium"
                              >
                                Book Free Demo
                              </Link>
                            </div>
                          </div>

                          {/* Right Column: Courses in Active Category + Bottom CTA */}
                          <div className="col-span-7 p-5 flex flex-col justify-between bg-white">
                            <div>
                              <div className="mb-4">
                                <h3 className="text-base font-semibold text-slate-900">
                                  {activeCategoryObj.label}
                                </h3>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  {activeCategoryObj.subtitle}
                                </p>
                              </div>

                              <div className="space-y-2.5 max-h-[310px] overflow-y-auto pr-1">
                                {!activeCategoryItems.length && emptyCatalog}
                                {activeCategoryItems.map((courseItem) => (
                                  <Link
                                    key={courseItem.href}
                                    to={courseItem.href}
                                    onClick={() => setOpenDropdown(null)}
                                    className="group/item flex items-start gap-3.5 p-3 rounded-xl border border-slate-200/90 bg-slate-50/50 hover:bg-blue-50/50 hover:border-blue-200 transition-all"
                                  >
                                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 flex items-center justify-center shrink-0 p-1.5 shadow-xs group-hover/item:border-blue-200">
                                      <img
                                        src={courseItem.logo}
                                        alt={`${courseItem.title} icon`}
                                        className="w-full h-full object-contain"
                                        loading="lazy"
                                      />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <div className="flex items-center justify-between gap-2">
                                        <p className="text-sm font-semibold text-slate-900 group-hover/item:text-progix-purple transition-colors truncate">
                                          {courseItem.title}
                                        </p>
                                        <span className="text-[11px] font-medium text-slate-500 inline-flex items-center gap-1 shrink-0">
                                          <Clock className="w-3 h-3" />
                                          {courseItem.duration}
                                        </span>
                                      </div>
                                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">
                                        {courseItem.description}
                                      </p>
                                    </div>
                                  </Link>
                                ))}
                              </div>
                            </div>

                            {/* Bottom Banner CTA */}
                            <div className="mt-4 p-4 rounded-xl bg-blue-50/80 border border-blue-100 flex items-center justify-between gap-4">
                              <div>
                                <p className="text-sm font-semibold text-slate-900">
                                  Free Offline Demo Class
                                </p>
                                <p className="text-xs text-slate-600 mt-0.5">
                                  Visit our Gomti Nagar, Lucknow center for a free trial.
                                </p>
                              </div>
                              <Link
                                to="/training/book-demo"
                                onClick={() => setOpenDropdown(null)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-progix-purple hover:bg-blue-800 text-white text-xs font-semibold whitespace-nowrap transition-colors shrink-0"
                              >
                                Book Demo
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                ) : item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 text-sm font-medium rounded-lg text-slate-700 hover:text-progix-navy hover:bg-slate-100 transition-all duration-200"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    to={item.href}
                    className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                      isActive(item.href)
                        ? 'text-progix-purple bg-blue-50'
                        : 'text-slate-700 hover:text-progix-navy hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/training/book-demo" className="text-sm font-semibold text-progix-purple hover:text-blue-800 transition-colors whitespace-nowrap">
              Free Offline Demo
            </Link>
            <Button variant="primary" size="sm" asChild>
              <Link to="/training/courses">Explore Courses</Link>
            </Button>
          </div>

          <button
            type="button"
            className="md:hidden p-2 text-progix-navy hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden px-4 pb-4 bg-white border-t border-slate-200 animate-slide-up max-h-[80vh] overflow-y-auto">
          <div className="space-y-2 pt-3">
            {navItems.map((item, index) => (
              <div key={index} className="border border-slate-200 rounded-xl overflow-hidden">
                {item.dropdown ? (
                  <>
                    <button
                      type="button"
                      className="w-full px-4 py-3 text-left text-sm font-medium text-progix-navy flex items-center justify-between bg-slate-50"
                      onClick={() => handleDropdownClick(index)}
                      aria-expanded={openDropdown === index}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Layers className="w-4 h-4 text-progix-purple" />
                        {item.label}
                      </span>
                      <ChevronDown className={`w-5 h-5 transition-transform ${openDropdown === index ? 'rotate-180' : ''}`} />
                    </button>
                    {openDropdown === index && (
                      <div className="bg-white py-2 space-y-1 px-4">
                        <label className="block text-sm font-medium">
                          Course category
                          <select value={activeMegaCat} onChange={e => setActiveMegaCat(e.target.value)} className="block w-full p-2 border rounded mt-1">
                            {megaMenuCategories.map(category => <option key={category.id} value={category.id}>{category.label}</option>)}
                          </select>
                        </label>
                        {activeCategoryItems.length ? activeCategoryItems.map(entry => (
                          <Link key={entry.href} to={entry.href} onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-blue-700">{entry.title}</Link>
                        )) : emptyCatalog}
                        {item.dropdown.map((subItem, subIndex) => (
                          <Link
                            key={subIndex}
                            to={subItem.href}
                            className="block py-2 text-sm text-slate-600 hover:text-progix-purple transition-colors"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-3 text-sm font-medium text-progix-navy hover:bg-slate-50 hover:text-progix-purple transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    to={item.href}
                    className="block px-4 py-3 text-sm font-medium text-progix-navy hover:bg-slate-50 hover:text-progix-purple transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-2 space-y-2">
              <Button variant="secondary" fullWidth asChild>
                <Link to="/training/book-demo">Book Free Offline Demo</Link>
              </Button>
              <Button variant="primary" fullWidth asChild>
                <Link to="/training/courses">Explore Courses</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
