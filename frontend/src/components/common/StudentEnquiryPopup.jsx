import { useState, useEffect } from 'react';
import {
  X,
  ArrowRight,
  GraduationCap,
  FileText,
  UserCheck,
  ShieldCheck,
  CheckCircle,
  ChevronDown,
} from 'lucide-react';
import { apiService } from '../../utils/api';
import { useCms } from '../../context/CmsContext';

const TRAINING_MODES = [
  'Offline Classroom Training (Lucknow Office)',
  '3 Months In-Office Apprenticeship',
  '6 Months In-Office Apprenticeship',
  'Free Offline Demo Class (Gomti Nagar)',
];

const FEATURE_ITEMS = [
  {
    icon: GraduationCap,
    highlight: 'Explore',
    sub: 'Courses',
    iconClass: 'bg-blue-50 text-[#1D4ED8] ring-1 ring-blue-100',
    textClass: 'text-[#1D4ED8]',
  },
  {
    icon: FileText,
    highlight: 'Clear',
    sub: 'Your Doubts',
    iconClass: 'bg-orange-50 text-[#E85D22] ring-1 ring-orange-100',
    textClass: 'text-[#E85D22]',
  },
  {
    icon: UserCheck,
    highlight: 'Get Expert',
    sub: 'Guidance',
    iconClass: 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100',
    textClass: 'text-emerald-600',
  },
  {
    icon: ShieldCheck,
    highlight: 'Secure',
    sub: 'Your Future',
    iconClass: 'bg-indigo-50 text-[#0B2545] ring-1 ring-indigo-100',
    textClass: 'text-[#0B2545]',
  },
];

export default function StudentEnquiryPopup({ isOpen, onClose }) {
  const { courses } = useCms();

  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    city: '',
    email: '',
    trainingMode: '',
    course: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanPhone = formData.mobile.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      await apiService.submitEnquiry({
        fullName: formData.fullName.trim(),
        mobile: cleanPhone,
        city: formData.city.trim(),
        email: formData.email.trim(),
        trainingMode: formData.trainingMode,
        course: formData.course,
        preferredBatch: formData.trainingMode,
        message: `City: ${formData.city.trim()} | Mode: ${formData.trainingMode}`,
      });
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          fullName: '',
          mobile: '',
          city: '',
          email: '',
          trainingMode: '',
          course: '',
        });
        onClose();
      }, 1800);
    } catch (err) {
      setErrorMsg(err.message || 'Unable to submit right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-enquiry-popup-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-5 bg-slate-950/60 backdrop-blur-[2px] animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[850px] bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 animate-slide-up border border-slate-200/80">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry popup"
          className="absolute top-3.5 right-3.5 z-30 w-8 h-8 rounded-full bg-white/90 hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT VISUAL PANEL */}
        <div className="hidden md:flex md:col-span-6 relative flex-col justify-between overflow-hidden bg-[#F8FAFC] p-7 min-h-[520px]">
          {/* Student Group Photo Anchored to Right Half */}
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=960&fit=crop&crop=faces"
            alt="Students learning at ProgiCode, Lucknow"
            className="absolute inset-y-0 right-0 w-[72%] h-full object-cover object-center pointer-events-none"
          />

          {/* Smooth White Left-to-Right Editorial Scrim for Crisp Typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/10 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/85 to-transparent pointer-events-none"
          />

          {/* Top Heading + Paper Plane SVG */}
          <div className="relative z-10">
            <div className="relative inline-block pr-12">
              {/* Decorative Paper Plane + Dashed Trail */}
              <svg
                viewBox="0 0 90 54"
                fill="none"
                className="w-16 h-10 absolute -top-1 right-0 text-[#E85D22]"
                aria-hidden="true"
              >
                <path
                  d="M22 8L4 15L13 19L19 25L22 8Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path d="M22 8L13 19" stroke="currentColor" strokeWidth="1.4" />
                <path
                  d="M24 22C38 18 52 24 50 35C48 44 64 46 78 38"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="3.5 3.5"
                  strokeLinecap="round"
                />
              </svg>

              <p className="text-xl font-bold text-slate-900 leading-tight">Your</p>
              <p className="text-[44px] font-bold text-[#0B2545] tracking-tight leading-[0.98]">
                Future
              </p>
              <p className="text-[28px] font-bold text-slate-900 tracking-tight leading-tight mt-0.5">
                Starts <span className="text-[#E85D22]">Here</span>
              </p>
            </div>

            {/* Slim Orange Accent Line + Dot */}
            <div className="flex items-center gap-1.5 mt-2.5 mb-3">
              <span className="w-12 h-[2px] bg-[#E85D22] rounded-full" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#E85D22]" />
            </div>

            <p className="text-xs text-slate-700 leading-relaxed max-w-[185px]">
              Have questions?
              <br />
              We&apos;re here to help you take the{' '}
              <span className="font-semibold text-[#E85D22]">next step</span>.
            </p>
          </div>

          {/* Middle 4 Feature Items */}
          <div className="relative z-10 my-4 space-y-2.5 max-w-[165px]">
            {FEATURE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.highlight}
                  className={`flex items-center gap-2.5 pb-2.5 ${
                    idx < FEATURE_ITEMS.length - 1 ? 'border-b border-slate-200/85' : ''
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${item.iconClass}`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="leading-tight">
                    <p className={`text-[11px] font-semibold ${item.textClass}`}>
                      {item.highlight}
                    </p>
                    <p className="text-[11px] font-medium text-slate-700">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom-Left Angled Callout Tag */}
          <div className="relative z-10 pt-1">
            <div className="inline-block -rotate-6 bg-[#0B2545] text-white px-4 py-2.5 rounded-xl shadow-lg border border-white/10">
              <p className="text-[11px] font-medium text-slate-200 leading-none">
                We&apos;re just
              </p>
              <p className="text-base font-bold italic text-[#F59E0B] leading-tight my-0.5">
                one step
              </p>
              <p className="text-[11px] font-medium text-slate-200 leading-none">away!</p>
            </div>
          </div>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="col-span-1 md:col-span-6 bg-white p-6 sm:p-8 flex flex-col justify-center">
          <h2
            id="student-enquiry-popup-title"
            className="text-xl sm:text-[22px] font-bold text-[#0F172A] text-center mb-5"
          >
            Student Enquiry
          </h2>

          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Enquiry Received!</h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xs mx-auto">
                Thank you! Our Gomti Nagar, Lucknow counselling team will call you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {errorMsg && (
                <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                  {errorMsg}
                </div>
              )}

              {/* Name */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#1D4ED8] focus:outline-none placeholder:text-slate-400"
                />
              </div>

              {/* Mobile & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Mobile<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    required
                    maxLength={10}
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="Phone number"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#1D4ED8] focus:outline-none placeholder:text-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    City<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="City name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#1D4ED8] focus:outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Email<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email address"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#1D4ED8] focus:outline-none placeholder:text-slate-400"
                />
              </div>

              {/* Training Mode */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Training Mode<span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    name="trainingMode"
                    required
                    value={formData.trainingMode}
                    onChange={handleChange}
                    className="w-full appearance-none px-3.5 py-2.5 pr-9 text-sm rounded-xl border border-slate-200 focus:border-[#1D4ED8] focus:outline-none bg-white text-slate-700"
                  >
                    <option value="" disabled>
                      Select Training Mode
                    </option>
                    {TRAINING_MODES.map((mode) => (
                      <option key={mode} value={mode}>
                        {mode}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Course */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Course<span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    name="course"
                    required
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full appearance-none px-3.5 py-2.5 pr-9 text-sm rounded-xl border border-slate-200 focus:border-[#1D4ED8] focus:outline-none bg-white text-slate-700"
                  >
                    <option value="" disabled>
                      Select a course
                    </option>
                    {courses.map((c) => (
                      <option key={c.slug || c.title} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Orange Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-2 py-3 px-5 rounded-xl bg-[#E85D22] hover:bg-[#d65018] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <span>{submitting ? 'Submitting...' : 'Submit'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
