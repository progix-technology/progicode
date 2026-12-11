import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import progicodeLogo from '../../assets/progicode-logo.png';
import { useCms } from '../../context/CmsContext';

const SPLASH_SEEN_KEY = 'progicode_splash_seen';

export default function SplashScreen() {
  const { pathname } = useLocation();
  const { siteSettings } = useCms();
  const isAdminRoute = pathname.startsWith('/admin');
  const hasSeenSplash = typeof window !== 'undefined' && sessionStorage.getItem(SPLASH_SEEN_KEY) === '1';
  const hasCriticalCmsData = (siteSettings?.heroSlides?.length || 0) > 0;

  const [visible, setVisible] = useState(!isAdminRoute && !hasSeenSplash);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (isAdminRoute || sessionStorage.getItem(SPLASH_SEEN_KEY) === '1') {
      return undefined;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    // Let the first visit use the splash as a short critical-data preload screen.
    // The fallback timeout prevents a slow API from blocking the website.
    const holdDuration = prefersReducedMotion ? 350 : hasCriticalCmsData ? 950 : 2200;
    const exitDuration = prefersReducedMotion ? 200 : 550;

    document.body.style.overflow = 'hidden';

    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, holdDuration);

    const unmountTimer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem(SPLASH_SEEN_KEY, '1');
      document.body.style.overflow = '';
    }, holdDuration + exitDuration);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(unmountTimer);
      document.body.style.overflow = '';
    };
  }, [hasCriticalCmsData, isAdminRoute]);

  if (isAdminRoute || !visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading ProgiCode"
      style={{ backgroundColor: '#F8FAFC' }}
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden bg-[#F8FAFC] transition-transform duration-500 ease-in-out ${
        exiting ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      {/* 100% Solid Opaque Light Surface Layer (Zero Transparency) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#F8FAFC] via-[#FFFFFF] to-[#EFF6FF] pointer-events-none"
      />

      {/* Subtle Light Architectural Grid Texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.04) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      {/* Soft Solid-Backed Royal Blue Glow */}
      <div
        aria-hidden="true"
        className="absolute w-[460px] h-[460px] rounded-full bg-[#DBEAFE] opacity-60 blur-[100px] pointer-events-none"
      />

      {/* Signature Corporate Royal Blue Corner Wedges */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-28 sm:w-44 h-20 sm:h-32 bg-[#1D4ED8] pointer-events-none"
        style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-36 sm:w-56 h-16 sm:h-24 bg-[#1D4ED8] pointer-events-none"
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
      />

      {/* Main Center Brand Reveal */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 animate-splash-in">
        {/* Logo Container */}
        <div className="relative mb-6">
          <div className="bg-white rounded-2xl px-8 py-5 shadow-[0_14px_38px_-10px_rgba(15,23,42,0.14)] border border-slate-200">
            <img
              src={progicodeLogo}
              alt="ProgiCode Training & Development"
              className="h-14 sm:h-16 md:h-20 w-auto object-contain mix-blend-multiply"
            />
          </div>
        </div>

        {/* Brand Heading */}
        <h1 className="text-lg sm:text-xl font-semibold tracking-[0.04em] text-[#0F172A]">
          Practical In-Office IT Training &amp; Development
        </h1>

        <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-600 tracking-wide">
          A Division of PROGIX TECHNOLOGIES LLP &bull;{' '}
          <span className="text-[#1D4ED8] font-semibold">Lucknow</span>
        </p>

        {/* Sleek Light-Theme Loading Progress Bar */}
        <div className="mt-8 w-56 sm:w-64">
          <div className="h-1.5 w-full bg-slate-200 rounded-sm overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#1D4ED8] via-blue-500 to-[#E85D22] animate-splash-progress" />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            <span>Gomti Nagar, Lucknow</span>
            <span className="text-[#1D4ED8]">Loading...</span>
          </div>
        </div>
      </div>
    </div>
  );
}
