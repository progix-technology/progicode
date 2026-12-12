import { useState, useMemo, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle,
  Code,
  GraduationCap,
  Briefcase,
  ChevronRight,
  ChevronLeft,
  Clock,
  Calendar,
  MapPin,
  Phone,
  Terminal,
  ShieldCheck,
  ExternalLink,
  Plus,
  Send,
} from 'lucide-react';
import { Button, Card, TestimonialSlider, EnquiryForm } from '../components';
import { NotchedProjectCard } from '../components/ui/NotchedProjectCard';
import { DesignerServiceCard } from '../components/ui/DesignerServiceCard';
import { formatDateShort } from '../utils/helpers';
import { useCms } from '../context/CmsContext';
import aboutImg from '../assets/about.webp';
import learn480 from '../assets/learn-section-480.webp';

function optimizeHeroImage(src) {
  if (!src || !src.includes('images.unsplash.com')) return src;
  const separator = src.includes('?') ? '&' : '?';
  return `${src}${separator}auto=format&fm=webp&q=72`;
}

// The hero is intentionally static so the first viewport never waits for CMS/API data.
// Other homepage sections continue to use the database-backed CMS.
const HARDCODED_HERO_SLIDES = [
  {
    id: 'it-services',
    eyebrow: 'PROGICODE • GOMTI NAGAR, LUCKNOW',
    line1: 'ENGINEERING SCALABLE',
    line2: 'IT SOLUTIONS IN LUCKNOW',
    subtitle: 'Custom Websites, Native Android Apps, Billing/CRM/HRMS/ERP Software, SEO, Digital Marketing, UI/UX & Python AI Automations delivered by our in-house engineering team.',
    highlights: [
      'Websites, Android Apps & Custom Enterprise Software (CRM, ERP, Billing)',
      'AI Automations with FastAPI, Python, Streamlit, LangChain & LangGraph',
      'Dedicated Lucknow Engineering Team with 100% Source-Code Ownership',
    ],
    ctaLabel: 'Explore IT Services',
    ctaHref: '/services',
    secondaryLabel: 'Request a Quote',
    secondaryHref: '/services#project-enquiry',
    watermarkImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=800&fit=crop',
    rightBgImage: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1100&h=800&fit=crop',
    rightBgAlt: 'Software engineering team at ProgiCode, Lucknow',
    collage: [
      { src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop', alt: 'Full-stack web development' },
      { src: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop', alt: 'Native Android mobile app development' },
      { src: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop', alt: 'Python AI automations' },
    ],
  },
  {
    id: 'in-office-training',
    eyebrow: 'PAID IN-OFFICE TRAINING • FOR FRESHERS',
    line1: 'LEARN INSIDE AN ACTIVE',
    line2: 'SOFTWARE COMPANY',
    subtitle: 'Fee-based practical offline training conducted directly inside our Lucknow IT office — guided by working engineers, with in-house job opportunities at PROGIX after completion.',
    highlights: [
      '100% Practical Offline Labs Inside Our Gomti Nagar, Lucknow Office',
      'In-House Job Opportunity at PROGIX TECHNOLOGIES LLP After Completion',
      'Free Demo Class Available Strictly on an Offline Basis Before Enrolling',
    ],
    ctaLabel: 'Explore Courses',
    ctaHref: '/training/courses',
    secondaryLabel: 'Book Free Offline Demo',
    secondaryHref: '/training/book-demo',
    watermarkImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=800&fit=crop',
    rightBgImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1100&h=800&fit=crop',
    rightBgAlt: 'Offline classroom training at ProgiCode, Lucknow',
    collage: [
      { src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=400&fit=crop', alt: 'Classroom training session' },
      { src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop', alt: 'Students collaborating on live projects' },
      { src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop', alt: 'Mentor guiding students' },
    ],
  },
  {
    id: 'apprenticeship',
    eyebrow: 'ADMISSIONS OPEN 2026–2027 • IN-OFFICE TRACKS',
    line1: '3 & 6 MONTHS PRACTICAL',
    line2: 'TRAINING PROGRAM',
    subtitle: 'Master production coding, Git workflows, and live client-grade projects in our structured 3-month and 6-month tracks — and qualify for direct in-house roles at PROGIX.',
    highlights: [
      '3 Months Track: Core Stack Mastery + 1 End-to-End Live Project',
      '6 Months Track: Full-Stack / App / AI Track + 2–3 Production Projects',
      'Verified Certificate + In-House Job Opportunity at PROGIX After Completion',
    ],
    ctaLabel: 'Explore Training Tracks',
    ctaHref: '/training',
    secondaryLabel: 'View Batch Schedule',
    secondaryHref: '/training/courses#batches',
    watermarkImage: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&h=800&fit=crop',
    rightBgImage: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1100&h=800&fit=crop',
    rightBgAlt: 'Trainees working with senior developers in Lucknow',
    collage: [
      { src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop', alt: 'Project architecture review' },
      { src: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=600&h=400&fit=crop', alt: 'Hands-on coding lab' },
      { src: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop', alt: 'Live software standup' },
    ],
  },
];

const trainingPillars = [
  {
    icon: Terminal,
    title: 'Daily Practical Coding Labs',
    desc: 'Structured classroom sessions focused on writing real code instead of slide-only theory.',
  },
  {
    icon: Briefcase,
    title: 'Active IT Company Mentors',
    desc: 'Learn directly from working software developers at ProgiCode.',
  },
  {
    icon: Code,
    title: 'Real-World Projects',
    desc: 'Build deployed web & mobile applications with Git workflows and code reviews.',
  },
  {
    icon: ShieldCheck,
    title: '3 & 6 Months Apprenticeship',
    desc: 'Structured offline apprenticeship tracks with live projects and verified certification.',
  },
];

const whyProgix = [
  'In-office practical training directly inside our active IT office',
  'In-house job opportunities at PROGIX TECHNOLOGIES LLP after training completion',
  'Dedicated offline classroom labs in Gomti Nagar, Lucknow',
  'Practical Git, REST API, database, and deployment workflows',
  'Small 15–20 student batches for personal mentor attention',
  'Weekly coding assignments and real project code reviews',
  '3 Months & 6 Months Paid Training & Apprenticeship Programs',
  'Verified ProgiCode & PROGIX completion certificates',
];

const steps = [
  { step: '01', title: 'Select Your Course', desc: 'Explore our 16 IT courses or 3/6 months training programs and pick your technology track.' },
  { step: '02', title: 'Attend Free Offline Demo', desc: 'Visit our Gomti Nagar, Lucknow office to meet our developers and attend a free offline demo.' },
  { step: '03', title: 'Train Inside Our Office', desc: 'Learn through daily hands-on coding sessions, live projects, and mentor code reviews in our office.' },
  { step: '04', title: 'Get Hired at PROGIX', desc: 'Complete your training & projects, earn certification, and join PROGIX TECHNOLOGIES LLP’s own team.' },
];

const DEVICON_URL = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const techStackGroups = [
  {
    groupTitle: 'Web & Modern Frameworks',
    items: [
      { name: 'HTML5', role: 'CORE WEB', roleColor: 'text-orange-600', icon: `${DEVICON_URL}/html5/html5-original.svg` },
      { name: 'CSS3 & Tailwind', role: 'UI / STYLING', roleColor: 'text-blue-600', icon: `${DEVICON_URL}/css3/css3-original.svg` },
      { name: 'JavaScript', role: 'LOGIC', roleColor: 'text-amber-600', icon: `${DEVICON_URL}/javascript/javascript-original.svg` },
      { name: 'React JS', role: 'FRONTEND', roleColor: 'text-sky-600', icon: `${DEVICON_URL}/react/react-original.svg` },
      { name: 'Next.js', role: 'FULL STACK', roleColor: 'text-slate-800', icon: `${DEVICON_URL}/nextjs/nextjs-original.svg` },
      { name: 'Node.js', role: 'BACKEND', roleColor: 'text-emerald-600', icon: `${DEVICON_URL}/nodejs/nodejs-original.svg` },
      { name: 'WordPress', role: 'CMS & WEB', roleColor: 'text-blue-700', icon: `${DEVICON_URL}/wordpress/wordpress-plain.svg` },
      { name: 'Figma', role: 'UI / UX', roleColor: 'text-rose-600', icon: `${DEVICON_URL}/figma/figma-original.svg` },
    ],
  },
  {
    groupTitle: 'Backend, Mobile, AI & Data',
    items: [
      { name: 'Python', role: 'AI / BACKEND', roleColor: 'text-blue-600', icon: `${DEVICON_URL}/python/python-original.svg` },
      { name: 'Django', role: 'WEB BACKEND', roleColor: 'text-emerald-700', icon: `${DEVICON_URL}/django/django-plain.svg` },
      { name: 'FastAPI', role: 'AI APIS', roleColor: 'text-teal-600', icon: `${DEVICON_URL}/fastapi/fastapi-original.svg` },
      { name: '.NET Core', role: 'ENTERPRISE', roleColor: 'text-indigo-600', icon: `${DEVICON_URL}/dotnetcore/dotnetcore-original.svg` },
      { name: 'PHP', role: 'BACKEND', roleColor: 'text-indigo-700', icon: `${DEVICON_URL}/php/php-original.svg` },
      { name: 'Java', role: 'SPRING BOOT', roleColor: 'text-red-600', icon: `${DEVICON_URL}/java/java-original.svg` },
      { name: 'Kotlin', role: 'ANDROID', roleColor: 'text-purple-600', icon: `${DEVICON_URL}/kotlin/kotlin-original.svg` },
      { name: 'Flutter', role: 'MOBILE APPS', roleColor: 'text-sky-600', icon: `${DEVICON_URL}/flutter/flutter-original.svg` },
    ],
  },
];

const SolidLaptopIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10H4V5zm-2 12h20a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-1a1 1 0 0 1 1-1z" />
  </svg>
);

const SolidSunIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <circle cx="12" cy="12" r="5" />
    <path d="M12 1a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V2a1 1 0 0 1 1-1zm0 18a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1zM4.22 4.22a1 1 0 0 1 1.42 0l1.41 1.42a1 1 0 1 1-1.41 1.41L4.22 5.64a1 1 0 0 1 0-1.42zm12.73 12.73a1 1 0 0 1 1.41 0l1.42 1.41a1 1 0 0 1-1.42 1.42l-1.41-1.42a1 1 0 0 1 0-1.41zM1 12a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H2a1 1 0 0 1-1-1zm18 0a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1zM5.64 16.95a1 1 0 0 1 1.41 1.41l-1.41 1.42a1 1 0 1 1-1.42-1.42l1.42-1.41zm12.72-12.73a1 1 0 0 1 1.42 1.42l-1.42 1.41a1 1 0 1 1-1.41-1.41l1.41-1.42z" />
  </svg>
);

const SolidSnowIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M11 2h2v3.59l1.79-1.8 1.42 1.42L13 8.41V11h2.59l3.2-3.21 1.42 1.42L18.41 11H22v2h-3.59l1.8 1.79-1.42 1.42L15.59 13H13v2.59l3.21 3.2-1.42 1.42L13 18.41V22h-2v-3.59l-1.79 1.8-1.42-1.42L11 15.59V13H8.41l-3.2 3.21-1.42-1.42L5.59 13H2v-2h3.59l-1.8-1.79 1.42-1.42L8.41 11H11V8.41L7.79 5.21l1.42-1.42L11 5.59V2z" />
  </svg>
);

const SolidFactoryIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M2 22V9l6 4V9l6 4V4h8v18H2zm14-14v3h3V8h-3zm0 5v3h3v-3h-3zM6 16v3h3v-3H6zm5 0v3h3v-3h-3z" />
  </svg>
);

const SolidAwardIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <circle cx="12" cy="9" r="6" />
    <path d="M8.5 14.8 7 22l5-2.5L17 22l-1.5-7.2a7.9 7.9 0 0 1-7 0z" />
  </svg>
);

const SolidCapIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm-7 9.18V16c0 2.21 3.13 4 7 4s7-1.79 7-4v-3.82l-7 3.82-7-3.82z" />
  </svg>
);

const SolidProjectIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <circle cx="6" cy="6" r="3" />
    <circle cx="18" cy="6" r="3" />
    <circle cx="12" cy="18" r="3" />
    <path d="M8.5 7.5 11 15l1.8-.6-2.5-7.5zm7 0L13 15l-1.8-.6 2.5-7.5zM9 5h6v2H9z" />
  </svg>
);

const SolidBookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M4 3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v18a1 1 0 0 1-1.45.9L12 18.62l-6.55 3.28A1 1 0 0 1 4 21V3zm4 4v2h8V7H8zm0 4v2h6v-2H8z" />
  </svg>
);

const SolidClockIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 10.41 3.29 3.3-1.42 1.41L11 13.24V7h2z" />
  </svg>
);

const careerGrowthPrograms = [
  {
    title: 'Vocational Training',
    duration: '45–60 DAYS',
    audience: 'Polytechnic & Diploma',
    deliverable: 'Hands-On Lab + Certificate',
    desc: 'Designed for Polytechnic & Diploma students to explore software engineering and start hands-on coding.',
    href: '/training/programs',
    icon: SolidLaptopIcon,
    iconBg: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200/70',
    accentBar: 'bg-blue-600',
  },
  {
    title: 'Full-Stack Bootcamp Training',
    duration: '3–4 MONTHS',
    audience: 'B.Tech, BCA, MCA & Freshers',
    deliverable: '2 Live Projects + Code Review',
    desc: 'Year-round offline coding bootcamp focused on React, Node.js, Python/Django, databases, and full-stack deployment.',
    href: '/training/programs/fullstack-bootcamp',
    icon: SolidSunIcon,
    iconBg: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200/70',
    accentBar: 'bg-sky-500',
  },
  {
    title: 'Job-Ready Office Training',
    duration: '3 MONTHS',
    audience: 'Graduates & Career Switchers',
    deliverable: 'Office Workflow + Job Prep',
    desc: 'Practical in-office training built around real engineering standards, Git workflows, API architecture, and live tasks.',
    href: '/training/programs/job-ready-training',
    icon: SolidSnowIcon,
    iconBg: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70',
    accentBar: 'bg-emerald-600',
  },
  {
    title: 'Industrial Training',
    duration: '45–60 DAYS',
    audience: 'Engineering Graduates',
    deliverable: 'Real Company Workflow',
    desc: 'Structured for B.Tech/BCA/MCA students to bridge academic knowledge with real software development.',
    href: '/training/programs/industrial-training',
    icon: SolidFactoryIcon,
    iconBg: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/70',
    accentBar: 'bg-indigo-600',
  },
  {
    title: '3 Months Apprenticeship',
    duration: '3 MONTHS',
    audience: 'Freshers • In-House Job Track',
    deliverable: '1 Production Project',
    featured: true,
    desc: 'Practical offline apprenticeship inside our office with daily lab coding, code reviews, and in-house job opportunity.',
    href: '/training/apprenticeship',
    icon: SolidAwardIcon,
    iconBg: 'bg-orange-50 text-[#E85D22] ring-1 ring-orange-200/80',
    accentBar: 'bg-[#E85D22]',
  },
  {
    title: '6 Months Apprenticeship',
    duration: '6 MONTHS',
    audience: 'Freshers • In-House Job Track',
    deliverable: '2–3 Live Projects + Git',
    featured: true,
    desc: 'Comprehensive full-stack apprenticeship with production projects, Agile workflows, and direct in-house hiring path.',
    href: '/training/apprenticeship',
    icon: SolidCapIcon,
    iconBg: 'bg-blue-50 text-[#1D4ED8] ring-1 ring-blue-200/80',
    accentBar: 'bg-[#1D4ED8]',
  },
  {
    title: 'Project Training',
    duration: '45–60 DAYS',
    audience: 'Final-Year Students',
    deliverable: 'Minor / Major Project + Viva',
    desc: 'Dedicated mentor guidance for final-year minor and major projects following clean SDLC practices.',
    href: '/training/programs/final-year-training',
    icon: SolidProjectIcon,
    iconBg: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/70',
    accentBar: 'bg-rose-600',
  },
  {
    title: 'Syllabus Training',
    duration: '45–60 DAYS',
    audience: 'B.Tech, BCA & Diploma',
    deliverable: 'Lab + Exam Preparation',
    desc: 'Covers college academic curriculum with practical lab implementation for B.Tech, BCA & Diploma.',
    href: '/training/courses',
    icon: SolidBookIcon,
    iconBg: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200',
    accentBar: 'bg-slate-700',
  },
  {
    title: 'Weekend Practical Training',
    duration: 'FLEXIBLE',
    audience: 'College & Working Learners',
    deliverable: 'Sat–Sun Offline Labs',
    desc: 'Saturday–Sunday offline classroom sessions tailored for college students and working learners.',
    href: '/training/programs/professional-training',
    icon: SolidClockIcon,
    iconBg: 'bg-teal-50 text-teal-700 ring-1 ring-teal-200/70',
    accentBar: 'bg-teal-600',
  },
];

export default function Home() {
  const { courses, batches: cmsBatches, services: itServices, blogs, siteSettings } = useCms();
  const bannerSlides = HARDCODED_HERO_SLIDES;
  const recentBlogs = blogs.slice(0, 3);
  const campusLabCards = [
    {
      tag: 'Offline Labs • Gomti Nagar',
      title: 'Interactive Classroom & Coding Labs',
      desc: 'Dedicated in-office workstations at our Vibhuti Khand center where trainees write, test, and debug real application code every day.',
      points: ['Small-batch offline seating', 'Daily practical lab tasks'],
      icon: Terminal,
      accent: 'bg-[#1D4ED8]',
      iconStyle: 'bg-blue-50 text-[#1D4ED8] border-blue-200',
    },
    {
      tag: 'Git & Production Workflow',
      title: 'Hands-On Live Project Sprints',
      desc: 'Move beyond textbook syntax by building full-stack web, mobile, and AI modules on structured Git branches with real APIs.',
      points: ['Real Git & PR code reviews', 'End-to-end live deployment'],
      icon: Code,
      accent: 'bg-emerald-600',
      iconStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      tag: 'Agile Office Culture',
      title: 'Collaborative Problem Solving',
      desc: 'Train inside an active software company environment with peer code discussions, schema planning, and real debugging drills.',
      points: ['Team sprint discussions', 'System architecture breakdowns'],
      icon: Briefcase,
      accent: 'bg-[#E85D22]',
      iconStyle: 'bg-orange-50 text-[#E85D22] border-orange-200',
    },
    {
      tag: 'Senior Developer Guidance',
      title: '1-on-1 Working Engineer Mentorship',
      desc: 'Get direct doubt resolution, portfolio reviews, and interview preparation from senior engineers working on live client systems.',
      points: ['Personal mentor feedback', 'In-house job readiness evaluation'],
      icon: ShieldCheck,
      accent: 'bg-indigo-600',
      iconStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartX = useRef(null);
  const [activeProject, setActiveProject] = useState(0);
  const projectTouchStartX = useRef(null);
  const coursesScrollRef = useRef(null);

  useEffect(() => {
    const sections = document.querySelectorAll('.home-page section');
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (bannerSlides.length < 2) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [bannerSlides.length]);

  useEffect(() => {
    const slide = bannerSlides[activeSlide];
    if (!slide) return;
    [slide.rightBgImage, ...(slide.collage || []).map((image) => image.src)]
      .filter(Boolean)
      .forEach((src) => {
        const image = new Image();
        image.src = optimizeHeroImage(src);
      });
  }, [activeSlide, bannerSlides]);

  const goToPrevSlide = () => {
    if (!bannerSlides.length) return;
    setActiveSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);
  };

  const goToNextSlide = () => {
    if (!bannerSlides.length) return;
    setActiveSlide((prev) => (prev + 1) % bannerSlides.length);
  };

  const handleBannerTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleBannerTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) goToNextSlide();
      else goToPrevSlide();
    }
    touchStartX.current = null;
  };

  const scrollCourses = (direction) => {
    const el = coursesScrollRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 24 : 360;
    el.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' });
  };

  const filteredCourses = courses;

  const upcomingBatches = useMemo(
    () => cmsBatches.filter((b) => b.status !== 'Completed').slice(0, 6),
    [cmsBatches]
  );
  const featuredTestimonials = useMemo(() => (siteSettings?.testimonials || []).slice(0, 6), [siteSettings]);
  const featuredProjects = useMemo(() => (siteSettings?.projects || []).slice(0, 3), [siteSettings]);
  useEffect(() => {
    if (activeProject >= featuredProjects.length) setActiveProject(0);
  }, [activeProject, featuredProjects.length]);

  useEffect(() => {
    if (featuredProjects.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveProject((prev) => (prev + 1) % featuredProjects.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featuredProjects.length]);

  const goToPreviousProject = () => {
    if (!featuredProjects.length) return;
    setActiveProject((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  };

  const goToNextProject = () => {
    if (!featuredProjects.length) return;
    setActiveProject((prev) => (prev + 1) % featuredProjects.length);
  };

  const handleProjectTouchStart = (event) => {
    projectTouchStartX.current = event.touches[0].clientX;
  };

  const handleProjectTouchEnd = (event) => {
    if (projectTouchStartX.current === null) return;
    const delta = projectTouchStartX.current - event.changedTouches[0].clientX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) goToNextProject();
      else goToPreviousProject();
    }
    projectTouchStartX.current = null;
  };
  const homeFAQs = useMemo(
    () =>
      (siteSettings?.faqs || []).slice(0, 8).map((f, idx) => ({
        id: f._id || idx + 1,
        question: f.q || f.question,
        answer: f.a || f.answer,
      })),
    [siteSettings]
  );
  const activeMarqueeItems = useMemo(
    () =>
      (siteSettings?.marqueeUpdates || [])
        .filter((m) => m.isActive !== false && m.text)
        .map((m) => ({ icon: GraduationCap, text: m.text })),
    [siteSettings]
  );

  return (
    <div className="home-page min-h-screen bg-white">
      {/* HERO BANNER - Full-Bleed Swipeable Institute Collage Banner (Fixed Uniform Height) */}
      <section
        className="relative w-full overflow-hidden bg-white select-none"
        onTouchStart={handleBannerTouchStart}
        onTouchEnd={handleBannerTouchEnd}
      >
        {/* Horizontal Sliding Track — Full Banner Swipes Together */}
        <div
          className="flex transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {bannerSlides.map((slide, idx) => (
            <div
              key={slide.id}
              data-active={idx === activeSlide ? 'true' : 'false'}
              className="home-hero-slide relative w-full shrink-0 overflow-hidden bg-white min-h-[570px] sm:min-h-[590px] lg:h-[605px] flex items-stretch"
            >
              {/* Left-side faded grayscale watermark unique per slide */}
              <div
                aria-hidden="true"
                className="home-hero-watermark absolute inset-y-0 left-0 w-full lg:w-[60%] bg-cover bg-center grayscale opacity-15 pointer-events-none"
                style={{ backgroundImage: `url('${optimizeHeroImage(slide.watermarkImage)}')` }}
              />
              <div
                aria-hidden="true"
                className="home-hero-overlay absolute inset-y-0 left-0 w-full lg:w-[60%] bg-gradient-to-r from-white/75 via-white/60 to-white/95 pointer-events-none"
              />

              {/* Top-left diagonal royal blue geometric wedge */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-0 left-0 w-32 lg:w-44 h-24 lg:h-32 bg-[#1D4ED8] pointer-events-none z-10"
                style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
              />

              {/* Bottom-left diagonal royal blue geometric wedge */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute bottom-0 left-0 w-56 lg:w-[360px] h-20 lg:h-24 bg-[#1D4ED8] pointer-events-none z-10"
                style={{ clipPath: 'polygon(0 0, 100% 100%, 0 100%)' }}
              />

              {/* On mobile, show the main banner image above the content instead of behind it. */}
              <div className="home-mobile-banner-image lg:hidden w-full h-44 sm:h-56 overflow-hidden">
                <img
                  src={optimizeHeroImage(slide.rightBgImage)}
                  alt={slide.rightBgAlt}
                  className="w-full h-full object-cover"
                  loading={idx === activeSlide ? 'eager' : 'lazy'}
                  fetchPriority={idx === activeSlide ? 'high' : 'low'}
                />
              </div>

              {/* Right-side full-color background photo unique per slide */}
              <div className="hidden lg:block absolute inset-y-0 right-0 w-[44%] overflow-hidden">
                <img
                  src={slide.rightBgImage}
                  alt={slide.rightBgAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-slate-900/15" />
              </div>

              {/* Main Content Grid */}
              <div className="home-hero-content relative z-20 w-full px-5 sm:px-10 lg:px-14 py-12 lg:py-10 grid lg:grid-cols-12 gap-8 items-center">
                {/* Banner copy */}
                <div
                  className="home-hero-copy lg:col-span-6 xl:col-span-6 sm:pl-6 lg:pl-10 motion-reveal-left"
                  key={`${slide.id}-copy-${idx === activeSlide}`}
                  style={idx === activeSlide ? { opacity: 1, transform: 'none', animation: 'none' } : undefined}
                >
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-slate-700 mb-3">
                    {slide.eyebrow}
                  </p>

                  {idx === 0 ? (
                    <h1 className="font-bold uppercase tracking-tight leading-[1.06] text-[#1D4ED8] mb-4">
                      <span className="block text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px]">{slide.line1}</span>
                      <span className="block text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] mt-1 text-progix-navy">{slide.line2}</span>
                    </h1>
                  ) : (
                    <h2 className="font-bold uppercase tracking-tight leading-[1.06] text-[#1D4ED8] mb-4">
                      <span className="block text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px]">{slide.line1}</span>
                      <span className="block text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] mt-1 text-progix-navy">{slide.line2}</span>
                    </h2>
                  )}

                  <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-xl mb-4 line-clamp-3">
                    {slide.subtitle}
                  </p>
                </div>

                {/* Center-Right Cascading White-Framed Collage Photos */}
                <div className="home-hero-collage-wrap lg:col-span-6 xl:col-span-6 lg:row-span-2 flex flex-col items-center lg:items-start lg:pl-4 motion-reveal-right">
                  <div className="home-hero-collage relative w-full max-w-[475px] lg:max-w-[530px] grid grid-cols-1 gap-3 sm:block sm:h-[455px]">
                    <div className="sm:absolute sm:top-0 sm:left-0 sm:w-[282px] bg-white p-1.5 shadow-xl border border-slate-200/80 transform sm:-rotate-1 z-30">
                      <img src={optimizeHeroImage(slide.collage[0].src)} alt={slide.collage[0].alt} className="w-full h-38 sm:h-[154px] object-cover" loading={idx === activeSlide ? 'eager' : 'lazy'} />
                    </div>
                    <div className="sm:absolute sm:top-[140px] sm:left-[78px] sm:w-[288px] bg-white p-1.5 shadow-xl border border-slate-200/80 transform sm:rotate-1 z-20">
                      <img src={optimizeHeroImage(slide.collage[1].src)} alt={slide.collage[1].alt} className="w-full h-38 sm:h-[156px] object-cover" loading={idx === activeSlide ? 'eager' : 'lazy'} />
                    </div>
                    <div className="sm:absolute sm:bottom-0 sm:left-[160px] sm:w-[282px] bg-white p-1.5 shadow-xl border border-slate-200/80 transform sm:-rotate-1 z-30">
                      <img src={optimizeHeroImage(slide.collage[2].src)} alt={slide.collage[2].alt} className="w-full h-38 sm:h-[154px] object-cover" loading={idx === activeSlide ? 'eager' : 'lazy'} />
                    </div>
                  </div>
                </div>

                {/* Highlights and actions */}
                <div
                  className="home-hero-details lg:col-span-6 xl:col-span-6 sm:pl-6 lg:pl-10"
                  key={`${slide.id}-details-${idx === activeSlide}`}
                  style={idx === activeSlide ? { opacity: 1, transform: 'none', animation: 'none' } : undefined}
                >
                  <ul className="space-y-2 mb-6 max-w-xl">
                    {slide.highlights.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-slate-800">
                        <CheckCircle className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary" size="lg" asChild>
                      <Link to={slide.ctaHref}>
                        {slide.ctaLabel}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" size="lg" asChild className="bg-white/95">
                      <Link to={slide.secondaryHref}>{slide.secondaryLabel}</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Center Dots Only */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
          {bannerSlides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show ${slide.line1} ${slide.line2} slide`}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeSlide
                  ? 'bg-[#1D4ED8] scale-115'
                  : 'bg-slate-400/70 hover:bg-slate-500'
              }`}
            />
          ))}
        </div>
      </section>

      {/* LATEST UPDATES MARQUEE BAR */}
      <div className="relative w-full bg-[#0B66C3] text-white overflow-hidden border-b border-blue-800/40">
        <div className="flex items-stretch min-h-[56px]">
          <div
            className="relative z-10 bg-[#E85D22] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider pl-6 pr-10 sm:pl-8 sm:pr-12 py-4 flex items-center shrink-0"
            style={{ clipPath: 'polygon(0 0, calc(100% - 22px) 0, 100% 100%, 0 100%)' }}
          >
            <span className="whitespace-nowrap">Latest Updates</span>
          </div>

          <div className="flex-1 overflow-hidden flex items-center py-4">
            <div className="animate-marquee flex items-center">
              {[...activeMarqueeItems, ...activeMarqueeItems].map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-2.5 text-sm font-medium text-white whitespace-nowrap mx-10">
                  <item.icon className="w-4 h-4 text-sky-200 shrink-0" />
                  <span>{item.text}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ABOUT PROGICODE & PROGIX TECHNOLOGIES LLP - Immediately After Banner & Marquee */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: ProgiCode First, Then Sub-Part of PROGIX TECHNOLOGIES LLP */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-progix-purple mb-2.5">
                About ProgiCode &bull; A Division of PROGIX TECHNOLOGIES LLP
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold text-progix-navy tracking-tight leading-[1.2] mb-5">
                About ProgiCode — Practical IT Training &amp; Skill Development in Lucknow
              </h2>

              <div className="space-y-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
                <p>
                  <strong className="font-semibold text-progix-navy">ProgiCode (Training &amp; Development)</strong> is a
                  hands-on offline IT training and career-building center in Gomti Nagar, Lucknow. At ProgiCode,
                  students and freshers master Full-Stack Web Development, Mobile Apps, Data Science, AI &amp; ML,
                  UI/UX Design, and Digital Marketing through daily practical coding labs, real Git workflows, and
                  live project deployments instead of classroom theory.
                </p>
                <p>
                  <strong className="font-semibold text-progix-navy">
                    ProgiCode is the dedicated Training &amp; Skill Development sub-part (division) of PROGIX TECHNOLOGIES LLP
                  </strong>{' '}
                  — an active IT Services &amp; Software Engineering company building Websites, Android Apps, Custom
                  CRM/ERP/Billing Software, SEO, and Python AI Automations for businesses. Because ProgiCode runs
                  directly inside our parent IT company&apos;s Lucknow office, trainees learn under working software
                  engineers and qualify for{' '}
                  <strong className="font-semibold text-progix-navy">
                    direct in-house job opportunities at PROGIX TECHNOLOGIES LLP
                  </strong>
                  .
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-7">
                <Button variant="primary" asChild>
                  <Link to="/training/about">
                    More About ProgiCode
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <a
                    href="https://progixtechnology.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Parent Company (PROGIX)
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>

            {/* Right: Large Framed ProgiCode Classroom Photo */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-lg p-1.5 sm:p-2">
                <img
                  src={aboutImg}
                  alt="ProgiCode practical classroom training inside PROGIX TECHNOLOGIES LLP, Lucknow"
                  className="w-full h-[270px] sm:h-[360px] lg:h-[395px] object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING PILLARS */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="container-custom">
          <div className="home-training-pillars grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {trainingPillars.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-5 border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center mb-3.5">
                  <item.icon className="w-5 h-5 text-progix-purple" />
                </div>
                <h3 className="text-sm font-semibold text-progix-navy mb-1.5">{item.title}</h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE COURSES CATALOG */}
      <section className="section-padding bg-white" id="courses">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-progix-purple mb-2">
                Course Catalog
              </p>
              <h2 className="section-title text-progix-navy">
                Job-Oriented IT Training Courses
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 mt-2">
                Offline classroom courses with complete syllabus, hands-on assignments, live projects, and certification.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button variant="outline" size="sm" asChild className="ml-1">
                <Link to="/training/courses">
                  View All <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Single-Line Horizontal Scroller with Notched Cards */}
          <div className="relative px-12 sm:px-14">
            <button
              type="button"
              onClick={() => scrollCourses('left')}
              className="course-carousel-control left-0"
              aria-label="Scroll courses left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollCourses('right')}
              className="course-carousel-control right-0"
              aria-label="Scroll courses right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div
              ref={coursesScrollRef}
              className="course-carousel-track flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 no-scrollbar"
            >
            {filteredCourses.map((course) => (
              <NotchedProjectCard
                key={course.slug}
                href={`/training/courses/${course.slug}`}
                title={course.title}
                description={course.shortDescription}
                image={course.thumbnail}
                imageAlt={`${course.title} classroom training course`}
                badge={`${course.duration} • ${course.mode}`}
                tags={course.skills.slice(0, 3)}
                surface="#ffffff"
                accent="#1D4ED8"
                accentForeground="#ffffff"
                className="w-full sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] shrink-0 snap-start"
              />
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* UPCOMING BATCHES SCHEDULE - Clean Structured Table */}
      <section className="section-padding bg-slate-50 border-y border-slate-200" id="batches">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-progix-purple mb-2">
                Batch Schedule
              </p>
              <h2 className="section-title text-progix-navy">Upcoming Classroom Batches</h2>
              <p className="text-sm sm:text-[15px] text-slate-600 mt-2">
                Weekday and weekend offline batches at our Gomti Nagar, Lucknow center. Free demo classes are offline only.
              </p>
            </div>
            <Button variant="outline" size="sm" asChild className="w-fit">
              <Link to="/training/courses#batches">
                Full Schedule <ChevronRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-5">Course &amp; Batch</th>
                    <th className="py-3.5 px-5">Start Date</th>
                    <th className="py-3.5 px-5">Timing &amp; Mode</th>
                    <th className="py-3.5 px-5">Seats</th>
                    <th className="py-3.5 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="home-stagger-list divide-y divide-slate-200 text-sm">
                  {upcomingBatches.map((batch) => (
                    <tr key={batch.id} className="hover:bg-slate-50/70 transition-colors">
                      <td data-label="Course & Batch" className="py-4 px-5">
                        <p className="font-semibold text-progix-navy">{batch.courseTitle}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {batch.batchName} &bull; {batch.duration}
                        </p>
                      </td>
                      <td data-label="Start Date" className="py-4 px-5 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {formatDateShort(batch.startDate)}
                        </span>
                      </td>
                      <td data-label="Timing & Mode" className="py-4 px-5">
                        <p className="text-slate-700 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          {batch.timing}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">Offline Classroom &bull; {batch.trainer}</p>
                      </td>
                      <td data-label="Seats" className="py-4 px-5 whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                          {batch.seatsAvailable}/{batch.seatsTotal} left
                        </span>
                      </td>
                      <td data-label="Action" className="py-4 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <Button variant="outline" size="sm" asChild>
                            <Link to={`/training/courses/${batch.courseSlug}#enquiry`}>Enquire</Link>
                          </Button>
                          {batch.isDemoAvailable && (
                            <Button variant="primary" size="sm" asChild>
                              <Link to="/training/book-demo">Free Offline Demo</Link>
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRY-READY TECHNOLOGY STACK */}
      <section className="section-padding bg-white border-b border-slate-200">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded bg-orange-50 text-[#E85D22] text-[11px] font-semibold uppercase tracking-[0.14em] mb-3">
              Practical Skills in Lucknow
            </span>
            <h2 className="section-title text-progix-navy">Industry-Ready Technology Stack</h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2.5 leading-relaxed">
              ProgiCode trains students on the exact technologies our engineering team uses for
              modern web development, mobile apps, custom software, and AI automations.
            </p>
          </div>

          <div className="space-y-10">
            {techStackGroups.map((group) => (
              <div key={group.groupTitle}>
                <div className="flex items-center gap-4 mb-5">
                  <h3 className="text-sm sm:text-base font-semibold text-progix-navy whitespace-nowrap">
                    {group.groupTitle}
                  </h3>
                  <div className="h-px bg-slate-200 flex-1" />
                </div>

                <div className="home-card-stagger grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-card rounded-xl px-4 py-4 flex items-center gap-4 transition-all"
                    >
                      <div className="w-11 h-11 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 p-2">
                        <img
                          src={tech.icon}
                          alt={tech.name}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className={`text-[10px] font-semibold uppercase tracking-wider ${tech.roleColor}`}>
                          {tech.role}
                        </p>
                        <p className="text-sm font-semibold text-progix-navy truncate mt-0.5">
                          {tech.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER GROWTH - OUR TRAINING PROGRAMS (Designer 3x3 Grid) */}
      <section className="section-padding bg-white border-b border-slate-200">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E85D22] mb-2">
                Career Growth &amp; In-Office Tracks
              </p>
              <h2 className="section-title text-progix-navy">Our Training Programs</h2>
              <p className="text-sm sm:text-[15px] text-slate-600 mt-2.5 leading-relaxed">
                Structured offline training programs conducted inside our Gomti Nagar, Lucknow office — from 45-day college modules to 3 &amp; 6 Months Apprenticeships with in-house job opportunities.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button variant="outline" size="sm" asChild>
                <Link to="/training/programs">
                  All Programs <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button variant="primary" size="sm" asChild>
                <Link to="/training/book-demo">
                  Free Offline Demo <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="home-program-stagger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {careerGrowthPrograms.map((prog) => {
              const Icon = prog.icon;
              return (
                <Link
                  key={prog.title}
                  to={prog.href}
                  className={`group relative flex flex-col justify-between rounded-xl overflow-hidden bg-white border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                    prog.featured
                      ? 'border-blue-200/90 ring-1 ring-blue-100/80 hover:border-[#1D4ED8]/60'
                      : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  {/* Top Accent Line */}
                  <div className={`h-1 w-full ${prog.accentBar}`} />

                  {/* Main Card Body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${prog.iconBg}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200/80 text-slate-700 text-[10px] font-semibold uppercase tracking-wider">
                          {prog.duration}
                        </span>
                        {prog.featured && (
                          <span className="px-2 py-0.5 rounded bg-orange-50 border border-orange-200/80 text-[#E85D22] text-[9px] font-semibold uppercase tracking-wider">
                            Flagship Track
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                      {prog.audience}
                    </p>
                    <h3 className="text-base sm:text-[17px] font-semibold text-progix-navy group-hover:text-[#1D4ED8] transition-colors mb-2 leading-snug">
                      {prog.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {prog.desc}
                    </p>
                  </div>

                  {/* Clean Bottom Metadata & Action Strip */}
                  <div className="px-6 py-3.5 bg-slate-50/85 border-t border-slate-100 flex items-center justify-between gap-3 group-hover:bg-blue-50/40 transition-colors">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 truncate">
                      <CheckCircle className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                      <span className="truncate">{prog.deliverable}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] group-hover:text-[#E85D22] transition-colors shrink-0">
                      Explore
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY LEARN WITH PROGICODE */}
      <section className="section-padding bg-slate-50 border-y border-slate-200">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 why-learn-photo">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-md">
                <img
                  src={learn480}
                  width={480}
                  height={270}
                  alt="ProgiCode Training & Development workstation in Lucknow"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[16/9] object-cover"
                />
                <div className="px-4 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                  <span className="font-semibold text-progix-navy">80% Lab Practice / 20% Concepts</span>
                  <span>Lucknow Center</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 why-learn-copy">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-progix-purple mb-2">
                Why ProgiCode
              </p>
              <h2 className="section-title text-progix-navy">
                Learn Software Development Inside an Active IT Company
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 mt-3 leading-relaxed">
                Our trainers are active developers who build client web and mobile applications daily.
                Every module reflects practical industry workflows rather than outdated textbook theory.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                {whyProgix.map((item, index) => (
                  <div key={index} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle className="w-4 h-4 text-progix-purple flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 mt-8">
                <Button variant="primary" asChild>
                  <Link to="/training/about">
                    About ProgiCode <ChevronRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/training/apprenticeship">3 &amp; 6 Months Apprenticeship</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-STEP ADMISSION PROCESS */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-progix-purple mb-2">
              How It Works
            </p>
            <h2 className="section-title text-progix-navy">Simple 4-Step Training Process</h2>
          </div>

          <div className="home-training-steps grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={index} className="p-5 rounded-xl border border-slate-200 bg-white">
                <span className="text-xs font-semibold text-progix-purple tracking-wider">{step.step}</span>
                <h3 className="text-base font-semibold text-progix-navy mt-2 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVE IT COMPANY SERVICES - Image Cards Grid */}
      <section className="section-padding bg-slate-50 border-y border-slate-200" id="services">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-progix-purple mb-2">
                IT Services &amp; Solutions
              </p>
              <h2 className="section-title text-progix-navy">
                Our Core IT Services &amp; Software Solutions
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 mt-2">
                Alongside paid in-office training, our engineering team delivers end-to-end websites, mobile apps,
                custom software, SEO, digital marketing, UI/UX, and AI automations.
              </p>
            </div>
            <Button variant="outline" size="sm" asChild className="w-fit shrink-0">
              <Link to="/services">
                Explore All IT Services <ChevronRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="home-services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {itServices.map((service) => (
              <DesignerServiceCard key={service.slug} service={service} />
            ))}

            {/* 8th Dedicated Proposal Request Card (Visually Distinct Action Card) */}
            <div className="rounded-2xl bg-white border-2 border-dashed border-blue-300 hover:border-[#1D4ED8] hover:shadow-xl overflow-hidden flex flex-col h-full min-h-[350px] transition-all duration-300">
              {/* Top Full-Width Slim Strip */}
              <div className="w-full bg-blue-50 border-b border-blue-200/80 px-4 py-2 text-center shrink-0">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1D4ED8]">
                  Free Project Consultation
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-center gap-6">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 text-[#1D4ED8] flex items-center justify-center shrink-0">
                      <Send className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-semibold text-progix-navy leading-snug">
                      Request a Project Proposal
                    </h3>
                </div>

                <Button variant="primary" size="sm" fullWidth asChild>
                  <Link to="/services#project-enquiry">
                    Send Proposal Request <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STUDENT PROJECTS */}
      <section className="section-padding bg-white border-b border-slate-200">
        <div className="container-custom">
          <div className="home-projects-heading flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-progix-purple mb-2">
                Student Portfolio
              </p>
              <h2 className="section-title text-progix-navy">Projects Built During Training</h2>
            </div>
            <Button variant="outline" size="sm" asChild className="w-fit">
              <Link to="/training/projects">
                All Projects <ChevronRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          {featuredProjects.length > 0 && (
            <div
              className="home-project-carousel md:hidden"
              onTouchStart={handleProjectTouchStart}
              onTouchEnd={handleProjectTouchEnd}
            >
              <Card hover className="p-0 overflow-hidden flex flex-col">
                <div className="aspect-video overflow-hidden bg-slate-100">
                  <img
                    src={featuredProjects[activeProject].image}
                    alt={`${featuredProjects[activeProject].title} project screenshot`}
                    className="w-full h-full object-cover"
                    loading={activeProject === 0 ? 'eager' : 'lazy'}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-xs font-medium text-progix-purple mb-1.5">{featuredProjects[activeProject].category}</span>
                  <h3 className="text-base font-semibold text-progix-navy mb-2">{featuredProjects[activeProject].title}</h3>
                  <p className="text-sm text-slate-600 mb-4 line-clamp-2">{featuredProjects[activeProject].description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {featuredProjects[activeProject].technology.slice(0, 4).map((tech, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/training/projects/${featuredProjects[activeProject].id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-progix-purple hover:underline"
                  >
                    View Project <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </Card>

              {featuredProjects.length > 1 && (
                <div className="flex items-center justify-center gap-4 mt-6 home-project-carousel-controls">
                  <button type="button" onClick={goToPreviousProject} aria-label="Previous project" className="p-2.5 rounded-xl border border-slate-200 bg-white text-progix-navy shadow-sm">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="flex items-center gap-2">
                    {featuredProjects.map((project, index) => (
                      <button
                        key={project.id || index}
                        type="button"
                        onClick={() => setActiveProject(index)}
                        aria-label={`Go to project ${index + 1}`}
                        aria-current={index === activeProject ? 'true' : 'false'}
                        className={`h-2.5 rounded-full transition-all ${index === activeProject ? 'bg-progix-purple w-8' : 'bg-slate-300 w-2.5'}`}
                      />
                    ))}
                  </div>
                  <button type="button" onClick={goToNextProject} aria-label="Next project" className="p-2.5 rounded-xl border border-slate-200 bg-white text-progix-navy shadow-sm">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="home-projects-grid hidden md:grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <Card key={project.id} hover className="p-0 overflow-hidden flex flex-col">
                <div className="aspect-video overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={`${project.title} project screenshot`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-xs font-medium text-progix-purple mb-1.5">{project.category}</span>
                  <h3 className="text-base font-semibold text-progix-navy mb-2">{project.title}</h3>
                  <p className="text-sm text-slate-600 mb-4 flex-1 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technology.slice(0, 4).map((tech, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/training/projects/${project.id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-progix-purple hover:underline"
                  >
                    View Project <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* APPRENTICESHIP PROGRAMS (3 MONTHS & 6 MONTHS) */}
      <section className="section-padding bg-slate-50 border-b border-slate-200">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-progix-purple mb-2">
                Hands-on Industry Track
              </p>
              <h2 className="section-title text-progix-navy">3 Months &amp; 6 Months Apprenticeship Programs</h2>
              <p className="text-sm sm:text-[15px] text-slate-600 mt-2">
                Practical offline apprenticeship at our Lucknow center designed to give students real development experience under working engineers.
              </p>
            </div>
            <Button variant="primary" size="sm" asChild className="w-fit">
              <Link to="/training/apprenticeship">
                Apply for Apprenticeship <ChevronRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              {
                duration: '3 Months Apprenticeship',
                tag: 'Short-Term Practical Track',
                desc: 'Ideal for college students and learners looking for focused offline coding exposure and 1 end-to-end live project.',
                points: [
                  'Daily practical lab coding with senior mentors',
                  '1 complete live project with Git & code reviews',
                  'Weekly assessments and doubt-clearing sessions',
                  'Official 3 Months Apprenticeship Certificate',
                ],
              },
              {
                duration: '6 Months Apprenticeship',
                tag: 'Comprehensive Production Track',
                desc: 'Ideal for final-year B.Tech, BCA, MCA students and graduates wanting deep full-stack mastery and multiple real projects.',
                points: [
                  'End-to-end architecture, APIs, database & deployment',
                  '2–3 production-grade projects for your GitHub portfolio',
                  'Agile task workflows and continuous mentor code reviews',
                  'Official 6 Months Apprenticeship Certificate',
                ],
              },
            ].map((track) => (
              <div key={track.duration} className="bg-white rounded-xl p-6 sm:p-7 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-progix-purple border border-blue-200/80">
                      {track.duration}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{track.tag}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-progix-navy mb-2">{track.duration} Program</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{track.desc}</p>
                  <ul className="space-y-2.5 mb-6">
                    {track.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle className="w-4 h-4 text-progix-purple flex-shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button variant="outline" fullWidth asChild>
                  <Link to="/training/apprenticeship#apply">
                    Apply for {track.duration} <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-white border-b border-slate-200 scroll-mt-24" id="testimonials">
        <div className="container-custom">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-progix-purple mb-2">
              Student Reviews
            </p>
            <h2 className="section-title text-progix-navy">What Our Students Say</h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2">
              Feedback from learners who completed classroom training at ProgiCode.
            </p>
          </div>

          <TestimonialSlider testimonials={featuredTestimonials} />
        </div>
      </section>

      {/* CAMPUS & LABS FEATURE CARDS */}
      <section className="section-padding bg-slate-50 border-b border-slate-200" id="campus-labs">
        <div className="container-custom">
          <div className="max-w-2xl mb-9">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-progix-purple mb-2">
              Campus &amp; Labs
            </p>
            <h2 className="section-title text-progix-navy">
              Inside ProgiCode Training Center
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2">
              A practical, software-office learning environment at Vibhuti Khand, Gomti Nagar, Lucknow built for real engineering growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {campusLabCards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-xl border border-slate-200/90 hover:border-[#1D4ED8]/45 shadow-[0_6px_24px_-14px_rgba(15,23,42,0.08)] hover:shadow-[0_16px_32px_-14px_rgba(29,78,216,0.14)] transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className={`h-1 w-full ${card.accent}`} />
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${card.iconStyle}`}
                      >
                        <card.icon className="w-5 h-5" />
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 text-right">
                        {card.tag}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-progix-navy leading-snug mb-2">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 space-y-1.5">
                  {card.points.map((pt) => (
                    <div key={pt} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <CheckCircle className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK OFFLINE COUNSELLING & ENQUIRY */}
      <section className="section-padding bg-white border-b border-slate-200">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-progix-purple mb-2">
                Free Offline Counselling
              </p>
              <h2 className="section-title text-progix-navy mb-3">
                Need Guidance Choosing the Right Course?
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 mb-6 leading-relaxed">
                Submit your enquiry or visit our Lucknow center for a personal counselling session.
                Free demo classes and career counselling are provided{' '}
                <span className="font-medium text-progix-navy">strictly on an offline basis</span> at our Gomti Nagar center.
              </p>

              <div className="space-y-3 mb-7 p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm">
                <div className="flex items-center gap-3 text-slate-700">
                  <Phone className="w-4 h-4 text-progix-purple shrink-0" />
                  <a href="tel:+918953208952" className="font-medium hover:text-progix-purple">
                    +91 89532 08952
                  </a>
                </div>
                <div className="flex items-start gap-3 text-slate-700">
                  <MapPin className="w-4 h-4 text-progix-purple shrink-0 mt-0.5" />
                  <span>D-71, Lower Ground Floor, Vibhuti Khand, Gomti Nagar, Lucknow, UP 226010</span>
                </div>
                <div className="flex items-center gap-3 text-slate-700">
                  <Clock className="w-4 h-4 text-progix-purple shrink-0" />
                  <span>Mon – Sat: 10:00 AM – 6:00 PM</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button variant="primary" asChild>
                  <Link to="/training/book-demo">Book Free Offline Demo</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/training/contact">Contact Page</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EnquiryForm className="p-6 sm:p-7" />
            </div>
          </div>
        </div>
      </section>

      {/* KNOWLEDGE BASE - GENERAL FAQ'S (2-Column Numbered Grid) */}
      <section className="section-padding bg-white border-b border-slate-200" id="faqs">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block px-3 py-1 rounded bg-blue-50 text-progix-purple text-[11px] font-semibold uppercase tracking-[0.14em] mb-2.5">
              Knowledge Base
            </span>
            <h2 className="section-title text-progix-navy">General FAQ&apos;s</h2>
            <div className="w-10 h-0.5 bg-[#E85D22] mx-auto mt-3 rounded-full" />
          </div>

          <div className="max-w-4xl mx-auto space-y-3">
            {homeFAQs.map((faq, index) => (
              <details
                key={faq.id}
                className="group border border-slate-200 rounded-lg overflow-hidden bg-white hover:border-blue-200 transition-colors"
              >
                <summary className="px-5 py-4 flex items-center justify-between gap-3 cursor-pointer list-none">
                  <span className="flex items-start gap-2.5 text-sm font-medium text-progix-navy">
                    <span className="text-xs font-semibold text-slate-400 mt-0.5 shrink-0">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  <span className="w-6 h-6 rounded-full bg-[#0B66C3] text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-open:rotate-45">
                    <Plus className="w-3.5 h-3.5" />
                  </span>
                </summary>
                <div className="px-5 pb-4 pt-3 text-sm text-slate-600 border-t border-slate-100 leading-relaxed">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/training/contact#faqs"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-progix-purple text-xs font-semibold transition-colors"
            >
              View All FAQ&apos;s
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* OUR RECENT BLOGS - Right Above Footer */}
      <section className="section-padding bg-slate-50 border-b border-slate-200" id="blogs">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E85D22] mb-2">
                Tech &amp; Career Insights
              </p>
              <h2 className="section-title text-progix-navy">Our Recent Blogs</h2>
            </div>
            <Button variant="outline" size="sm" asChild className="w-fit">
              <Link to="/blogs">
                View All Blogs <ChevronRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentBlogs.map((post) => {
              const postHref = post.slug ? `/blogs/${post.slug}` : post.href || '/blogs';
              const postImg = post.coverImage || post.image;
              const postDate = post.createdAt ? formatDateShort(post.createdAt) : post.date || 'Recent';
              return (
                <article
                  key={post._id || post.slug || post.id}
                  className="group bg-white border border-slate-200 rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all flex flex-col"
                >
                  <Link to={postHref} className="block aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={postImg}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#E85D22] uppercase tracking-wider mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{postDate}</span>
                    </div>
                    <Link to={postHref}>
                      <h3 className="text-[15px] font-semibold text-progix-navy group-hover:text-progix-purple transition-colors leading-snug mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                    </Link>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-4 flex-1 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <Link
                      to={postHref}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-progix-purple hover:text-blue-800 transition-colors"
                    >
                      Read Article
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-14 bg-slate-900 text-white">
        <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold text-white mb-1.5">
              Start Your IT Career with ProgiCode
            </h2>
            <p className="text-sm text-slate-300">
              Book a free offline demo class at our Gomti Nagar, Lucknow center and meet our trainers in person.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button variant="primary" size="lg" asChild>
              <Link to="/training/book-demo">Book Free Offline Demo</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-white !text-slate-900 hover:!bg-slate-800 hover:!text-white hover:!border-slate-500"
            >
              <Link to="/training/courses">Explore Courses</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
