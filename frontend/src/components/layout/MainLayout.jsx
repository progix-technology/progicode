import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Phone, ArrowUp, UserPlus } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import StudentEnquiryPopup from '../common/StudentEnquiryPopup';
import { ToastProvider } from '../../hooks/useToast';

const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.016c0 1.763.46 3.484 1.335 5.002L2 22l5.125-1.344a9.97 9.97 0 0 0 4.906 1.281h.004c5.523 0 10.015-4.492 10.015-10.016C22.05 6.492 17.554 2 12.031 2zm5.832 14.172c-.246.691-1.434 1.32-1.984 1.402-.504.074-1.156.105-1.867-.117-.434-.137-.992-.324-1.711-.633-3.012-1.297-4.977-4.324-5.129-4.527-.148-.199-1.227-1.633-1.227-3.113 0-1.484.777-2.215 1.055-2.516.273-.301.602-.375.801-.375.199 0 .398.004.574.012.184.008.43-.07.672.516.25.602.852 2.078.926 2.227.074.152.125.328.023.527-.098.203-.148.328-.301.504-.148.176-.316.391-.449.527-.148.148-.305.312-.133.613.176.301.777 1.281 1.668 2.074 1.148 1.023 2.113 1.34 2.414 1.488.301.152.477.125.652-.074.176-.203.75-.875.949-1.176.203-.301.402-.25.676-.148.277.098 1.754.828 2.055.977.301.152.5.227.574.352.074.125.074.727-.172 1.418z" />
  </svg>
);

const ENQUIRY_POPUP_SEEN_KEY = 'progicode_enquiry_popup_seen';

export default function MainLayout() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [quickRegisterOpen, setQuickRegisterOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('.page-content-motion section');
    if (!sections.length || !('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('in-view'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.10, rootMargin: '0px 0px -8% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  // Open the enquiry popup once per browser session, not on every refresh.
  useEffect(() => {
    if (pathname.startsWith('/admin')) return undefined;

    try {
      if (sessionStorage.getItem(ENQUIRY_POPUP_SEEN_KEY) === '1') return undefined;
      sessionStorage.setItem(ENQUIRY_POPUP_SEEN_KEY, '1');
    } catch {
      // If storage is unavailable, the popup still works for this page load.
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReducedMotion ? 750 : 2500;
    const timer = setTimeout(() => {
      setQuickRegisterOpen(true);
    }, delay);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 pt-16 md:pt-[104px]">
          <div className="page-content-motion">
            <Outlet />
          </div>
        </main>
        <Footer />

        {/* Floating Left Call & WhatsApp Buttons */}
        <div className="mobile-float-actions fixed left-4 bottom-6 z-40 flex flex-col gap-3">
          <a
            href="tel:+918953208952"
            aria-label="Call ProgiCode"
            title="Call +91 89532 08952"
            className="w-12 h-12 rounded-full bg-[#0277BD] hover:bg-[#01579B] text-white shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-110"
          >
            <Phone className="w-5 h-5" />
          </a>
          <a
            href="https://wa.me/918953208952?text=Hello%20ProgiCode%2C%20I%20would%20like%20to%20enquire%20about%20your%20courses%20and%20training%20programs."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="WhatsApp +91 89532 08952"
            className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-110"
          >
            <WhatsAppIcon className="w-6 h-6" />
          </a>
        </div>

        {/* Sticky Right-Edge "Register For Training" Tab */}
        <button
          type="button"
          onClick={() => setQuickRegisterOpen(true)}
          className="hidden sm:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 items-center gap-1.5 bg-[#E85D22] hover:bg-[#D14D15] text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-4 rounded-l-lg shadow-lg transition-colors cursor-pointer"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
          aria-label="Register for Training"
        >
          <UserPlus className="w-3.5 h-3.5 rotate-90 mb-1" />
          Register For Training
        </button>

        {/* Smooth Back-to-Top Button */}
        {showScrollTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed right-5 bottom-6 z-40 w-11 h-11 rounded-full bg-slate-900 hover:bg-[#1D4ED8] text-white shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* Student Enquiry Split Popup (Auto-opens on website open & via Register For Training tab) */}
        <StudentEnquiryPopup
          isOpen={quickRegisterOpen}
          onClose={() => setQuickRegisterOpen(false)}
        />
      </div>
    </ToastProvider>
  );
}
