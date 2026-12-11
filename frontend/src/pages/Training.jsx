import { Link } from 'react-router-dom';
import {
  Calendar,
  Code,
  Users,
  Award,
  Briefcase,
  CheckCircle,
  GitBranch,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { Button, PageBanner } from '../components/common';
import { ApprenticeshipForm } from '../components/forms/FormComponents';
import { useCms } from '../context/CmsContext';
import trainingBannerImg from '../assets/banners/training_page_banner_image.webp';

const benefits = [
  { icon: Code, title: 'Daily Hands-on Coding', desc: 'Write production-style code daily inside our Lucknow labs instead of passive theory lectures.' },
  { icon: Users, title: 'Engineer Mentorship', desc: 'Direct guidance and weekly code reviews from active software developers.' },
  { icon: GitBranch, title: 'Real Team Workflows', desc: 'Practice Git branching, sprint tasks, REST API integration, and live deployment.' },
  { icon: Award, title: 'Certificate & In-House Jobs', desc: 'Verified completion certificate plus direct in-house hiring evaluation.' },
];

const eligibility = [
  'B.Tech / B.E. (CS, IT, EC) students & fresh graduates',
  'BCA / MCA / B.Sc (CS/IT) / M.Sc students',
  'Polytechnic & Diploma in Computer Science / IT students',
  'Learners who want practical offline training inside an active IT company',
  'Candidates aiming for in-house job opportunities in Gomti Nagar, Lucknow',
];

const trainingFaqs = [
  { q: 'Which training programs are available at ProgiCode in Lucknow?', a: 'We offer Summer Training (45–50 Days), Summer Internship (3–6 Months), Apprenticeship (6 Months), Industrial Training (3–4 Months), Vocational Training (45–50 Days), Project Training (30 Days), Winter Training (45–50 Days), and Winter Internship (3–6 Months).' },
  { q: 'Are all training batches conducted offline?', a: 'Yes, all batches are conducted offline at our Vibhuti Khand, Gomti Nagar, Lucknow office (Mon – Sat, 10:00 AM – 6:00 PM) under active software engineers.' },
  { q: 'Will I receive an official certificate after completion?', a: 'Yes, upon completing your attendance, practical assignments, and project evaluation, you receive an official verified Training Certificate from ProgiCode (PROGIX TECHNOLOGIES LLP).' },
  { q: 'Do you provide in-house job opportunities after completing training?', a: 'Yes! Because all training happens inside our own working IT office in Lucknow, top performers completing our 3–6 months programs are evaluated directly for in-house software roles at PROGIX TECHNOLOGIES LLP.' },
  { q: 'Can I book a Free Demo Class before enrolling?', a: 'Yes, free demo classes and 1-on-1 career counselling are available strictly on an offline basis at our Gomti Nagar, Lucknow office.' },
];

export default function TrainingPage() {
  const { courses, siteSettings } = useCms();
  const cards = siteSettings?.trainingCards || [];

  return (
    <div className="min-h-screen bg-white">
      <PageBanner
        eyebrow="ProgiCode • Offline In-Office Training"
        title="Professional Training Programs in Lucknow"
        description="Explore our industry-focused IT training programs, transparent course fees, and durations designed to help students build practical skills inside our working Lucknow IT office."
        breadcrumb={[{ label: 'Training' }]}
        illustration={trainingBannerImg}
        mobileImageFirst
        actions={
          <>
            <Button variant="primary" asChild>
              <a href="#apply">Apply Now</a>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/training/book-demo">Book Free Offline Demo</Link>
            </Button>
          </>
        }
      />

      <section className="py-12 sm:py-14 bg-white border-b border-slate-200">
        <div className="container-custom">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((prog, idx) => (
              <article
                key={prog.id || idx}
                className="relative bg-gradient-to-b from-slate-800 to-slate-950 text-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col border border-slate-700/70"
              >
                <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                  <img
                    src={prog.image}
                    alt={`${prog.title} in Lucknow`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />
                  {prog.badge && (
                    <div className="absolute top-3 right-3 bg-[#E85D22] text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded shadow-md">
                      {prog.badge}
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-white tracking-tight">{prog.title}</h2>
                    <p className="text-slate-300 text-sm mt-2 leading-relaxed">{prog.description}</p>
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mt-4">
                      <Calendar className="w-4 h-4 text-[#E85D22] shrink-0" />
                      <span>Duration: {prog.duration}</span>
                    </div>
                    {prog.tag && (
                      <span className="mt-3 inline-block text-xs font-medium bg-slate-700/90 border border-slate-600 text-sky-200 px-3 py-1 rounded">
                        {prog.tag}
                      </span>
                    )}
                    <ul className="mt-4 text-left text-slate-300 text-sm space-y-1.5">
                      {(prog.points || []).map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#E85D22] font-bold leading-5">&bull;</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-slate-700/80 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="text-lg font-semibold text-white whitespace-nowrap">
                      {prog.fee} <span className="text-xs font-normal text-slate-400">/ course</span>
                    </p>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <Link
                        to={prog.syllabusHref || '/training/courses'}
                        className="flex-1 sm:flex-initial px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-900 text-xs font-semibold rounded-lg transition-colors text-center whitespace-nowrap"
                      >
                        View Syllabus
                      </Link>
                      <a
                        href="#apply"
                        className="flex-1 sm:flex-initial px-3.5 py-2 bg-[#E85D22] hover:bg-[#d65018] text-white text-xs font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-1 whitespace-nowrap"
                      >
                        Enroll Now <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50 border-b border-slate-200">
        <div className="container-custom">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-progix-purple mb-2">
              Practical Office Exposure
            </p>
            <h2 className="section-title text-progix-navy">Why Train With ProgiCode</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((item) => (
              <div key={item.title} className="p-5 rounded-xl border border-slate-200 bg-white">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center mb-3.5">
                  <item.icon className="w-5 h-5 text-[#1D4ED8]" />
                </div>
                <h3 className="text-sm font-semibold text-progix-navy mb-1.5">{item.title}</h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white border-b border-slate-200">
        <div className="container-custom grid lg:grid-cols-2 gap-10 items-start">
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-progix-navy mb-2 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#1D4ED8]" />
              Choose Your Technology Stack ({courses.length || 16} Tracks)
            </h2>
            <p className="text-sm text-slate-600 mb-5">
              Pick any technology domain from our active catalog for your selected training program.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {courses.map((c) => (
                <Link
                  key={c.slug}
                  to={`/training/courses/${c.slug}`}
                  className="px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-[#1D4ED8] text-xs sm:text-sm font-medium text-progix-navy transition-colors"
                >
                  {c.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-progix-navy mb-2 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-[#1D4ED8]" />
              Who Can Apply
            </h2>
            <p className="text-sm text-slate-600 mb-5">
              Open to college students, diploma holders, and fresh graduates in Lucknow &amp; across UP.
            </p>
            <ul className="space-y-3 mb-6">
              {eligibility.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/training/book-demo"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              Book Free Offline Demo Class <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50 border-b border-slate-200 scroll-mt-24" id="apply">
        <div className="container-custom max-w-2xl">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#E85D22] mb-2">
              Quick Enrollment
            </p>
            <h2 className="section-title text-progix-navy">Apply for Professional Training</h2>
            <p className="text-sm text-slate-600 mt-2">
              Select your preferred training program &amp; technology stack — our Gomti Nagar, Lucknow team will call you with batch details.
            </p>
          </div>
          <ApprenticeshipForm className="p-6 sm:p-8" />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="section-title text-progix-navy text-center mb-10">Training FAQs</h2>
          <div className="space-y-2.5">
            {trainingFaqs.map((faq, idx) => (
              <details key={idx} className="group border border-slate-200 rounded-lg overflow-hidden bg-white">
                <summary className="px-5 py-4 flex items-center justify-between cursor-pointer list-none">
                  <span className="text-sm sm:text-[15px] font-medium text-progix-navy pr-4">{faq.q}</span>
                  <span className="text-slate-400 transition-transform group-open:rotate-180">&#9662;</span>
                </summary>
                <div className="px-5 pb-4 pt-3 text-sm text-slate-600 border-t border-slate-100 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
