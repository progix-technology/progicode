import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Globe,
  Users,
  Award,
  Target,
  BookOpen,
  Code,
  Building2,
  Laptop,
  Wifi,
  CheckCircle,
  ExternalLink,
  Layers,
  Terminal,
  Briefcase,
} from 'lucide-react';
import { Button, Card, PageBanner } from '../components';
import aboutImg from '../assets/about.webp';
import progixLogo from '../assets/progix-logo.png';
import aboutBannerImg from '../assets/banners/about_page_banner_image.webp';

const mentorshipWings = [
  {
    icon: Code,
    domain: 'Full-Stack Web Engineering',
    stacks: 'MERN Stack, PHP (Laravel), ASP.NET Core, Advanced JS',
    focus: 'REST APIs, JWT security, database architecture, and live VPS/cloud deployment.',
  },
  {
    icon: Terminal,
    domain: 'Python, Data Science & Agentic AI',
    stacks: 'Python Stack, FastAPI, LangChain, LangGraph, ML',
    focus: 'Backend microservices, analytics pipelines, and production AI workflow automations.',
  },
  {
    icon: Laptop,
    domain: 'Mobile App Development',
    stacks: 'Flutter (Android & iOS), Native Android (Kotlin)',
    focus: 'Responsive mobile UI, Firebase/API integration, state management, and Play Store builds.',
  },
  {
    icon: Layers,
    domain: 'Product UI/UX & Digital Growth',
    stacks: 'Figma Design Systems, Technical SEO, Meta & Google Ads',
    focus: 'Wireframing, interactive prototypes, search ranking audits, and performance campaigns.',
  },
];

export default function AboutTraining() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <PageBanner
        eyebrow="ProgiCode • Training Division of PROGIX TECHNOLOGIES LLP"
        title="About ProgiCode — Practical IT Training & Development in Lucknow"
        description="ProgiCode is our dedicated hands-on IT training and skill-development initiative in Gomti Nagar, Lucknow — operating as an official sub-part of PROGIX TECHNOLOGIES LLP to turn learners into production-ready engineers."
        breadcrumb={[{ label: 'About ProgiCode' }]}
        illustration={aboutBannerImg}
        mobileImageFirst
        actions={
          <>
            <Button variant="primary" asChild>
              <Link to="/training/courses">Explore 16 Courses</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/training/book-demo">Book Free Offline Demo</Link>
            </Button>
          </>
        }
        stats={[
          { icon: Code, value: '80% Labs', label: 'Daily Hands-On Coding' },
          { icon: Users, value: '15–20', label: 'Focused Offline Batch Size' },
          { icon: Building2, value: 'PROGIX LLP', label: 'Parent Software Company' },
          { icon: Award, value: 'UPDESCO', label: 'Verified & Recognized' },
        ]}
      />

      {/* PART 1: First — All About ProgiCode */}
      <section className="section-padding bg-white border-b border-slate-200">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="inline-block px-3 py-1 rounded-md bg-blue-50 border border-blue-200/70 text-[#1D4ED8] text-xs font-semibold uppercase tracking-wider mb-3">
                01 &bull; Who We Are
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold text-progix-navy tracking-tight leading-[1.2] mb-4">
                What is ProgiCode?
              </h2>

              <div className="space-y-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
                <p>
                  <strong className="font-semibold text-progix-navy">
                    ProgiCode (Training &amp; Development)
                  </strong>{' '}
                  was created with one clear purpose: to replace outdated, theory-heavy computer coaching with real
                  software engineering practice in Lucknow. When BCA, B.Tech, MCA, B.Sc IT, and Diploma students
                  graduate, companies expect them to work with Git repositories, REST APIs, clean UI architectures,
                  and cloud servers from day one.
                </p>
                <p>
                  At ProgiCode, every batch trains <strong className="font-semibold text-progix-navy">100% offline</strong>{' '}
                  at our Vibhuti Khand, Gomti Nagar center. From 45-day Summer/Winter &amp; Industrial Training to
                  6-month Career Bootcamps and Apprenticeships, learners spend their sessions writing, debugging, and
                  shipping real applications across 16 modern technology tracks.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                {[
                  '16 Industry-Aligned Coding & Design Courses',
                  'Daily Practical Lab Execution (Not Slide Theory)',
                  'Live Portfolio Projects Hosted with Git',
                  'Free Offline Demo Session Before Enrolling',
                ].map((pt) => (
                  <div key={pt} className="flex items-center gap-2.5 text-sm text-slate-700 font-medium">
                    <CheckCircle className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Large ProgiCode Classroom Visual */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-1.5 sm:p-2 shadow-lg space-y-2.5">
                <div className="rounded-xl overflow-hidden bg-slate-900">
                  <img
                    src={aboutImg}
                    alt="ProgiCode practical classroom training in Gomti Nagar, Lucknow"
                    className="w-full h-[270px] sm:h-[360px] lg:h-[395px] object-cover"
                  />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed text-center px-2 pb-1">
                  Offline coding labs &amp; project mentorship at D-71, Lower Ground Floor, Vibhuti Khand, Gomti Nagar, Lucknow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART 2: Second — ProgiCode as a Sub-Part of PROGIX TECHNOLOGIES LLP */}
      <section className="section-padding bg-slate-50 border-b border-slate-200">
        <div className="container-custom">
          <div className="max-w-3xl mb-10">
            <span className="inline-block px-3 py-1 rounded-md bg-orange-50 border border-orange-200/80 text-[#E85D22] text-xs font-semibold uppercase tracking-wider mb-3">
              02 &bull; Our Parent Company Connection
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold text-progix-navy tracking-tight leading-[1.2] mb-3">
              ProgiCode is a Dedicated Sub-Part of PROGIX TECHNOLOGIES LLP
            </h2>
            <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
              Unlike standalone coaching centers, ProgiCode is backed by and operates directly inside an active
              software engineering firm — giving our trainees a real IT office ecosystem.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Parent Company Card */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3.5 pb-5 mb-5 border-b border-slate-100">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center shrink-0">
                    <img src={progixLogo} alt="PROGIX TECHNOLOGIES LLP" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                      Parent Organization
                    </p>
                    <h3 className="text-lg sm:text-xl font-semibold text-progix-navy">
                      PROGIX TECHNOLOGIES LLP
                    </h3>
                  </div>
                </div>

                <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  <p>
                    <strong className="font-semibold text-slate-900">PROGIX TECHNOLOGIES LLP</strong> is an active
                    software development and IT services company in Lucknow delivering production solutions for
                    startups, enterprises, and organizations — including Custom Websites, Native Android Apps,
                    Billing/CRM/HRMS/ERP Software, Technical SEO, Digital Marketing, UI/UX Design, and Python AI
                    Automations (FastAPI, LangChain, LangGraph).
                  </p>
                  <p>
                    To build strong engineering talent locally, PROGIX TECHNOLOGIES LLP established{' '}
                    <strong className="font-semibold text-slate-900">ProgiCode</strong> as its dedicated{' '}
                    <strong className="font-semibold text-slate-900">Training &amp; Talent Development sub-part</strong>.
                    Every syllabus taught at ProgiCode comes straight from the live frameworks, coding standards, and
                    architecture patterns used by PROGIX engineers every day.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-slate-100">
                <Button variant="primary" asChild>
                  <a href="https://progixtechnology.com/" target="_blank" rel="noopener noreferrer">
                    Visit Parent Company Website <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/services">
                    Explore PROGIX IT Services <ChevronRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* How This Sub-Part Structure Benefits Students */}
            <div className="lg:col-span-5 bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-2">
                  The ProgiCode &times; PROGIX Advantage
                </p>
                <h3 className="text-xl font-semibold leading-snug mb-5">
                  How Training Inside Our Parent IT Company Helps Your Career
                </h3>

                <ul className="space-y-4 text-sm text-slate-300">
                  {[
                    {
                      title: 'Working Engineers as Mentors',
                      desc: 'Your trainers are active developers building client products at PROGIX TECHNOLOGIES LLP.',
                    },
                    {
                      title: 'Real Office Workflow Exposure',
                      desc: 'Experience sprint planning, Git branch reviews, API debugging, and production deployments.',
                    },
                    {
                      title: 'Verified Company Certification',
                      desc: 'Receive training & project certificates backed by an active LLP software company.',
                    },
                    {
                      title: 'Direct In-House Job Opportunities',
                      desc: 'Top-performing ProgiCode trainees are evaluated directly for software roles at PROGIX.',
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-white">{item.title}</p>
                        <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART 3: Engineering Mentorship Wings (Replaces Fake Stock Trainer Headshots) */}
      <section className="section-padding bg-white border-b border-slate-200">
        <div className="container-custom">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-progix-purple mb-2">
              Engineering Mentorship
            </p>
            <h2 className="section-title text-progix-navy">
              Mentored by Working Engineers Across 4 Core Wings
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2">
              At ProgiCode, each batch is guided by domain specialists from PROGIX TECHNOLOGIES LLP&apos;s active development teams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mentorshipWings.map((wing) => (
              <Card key={wing.domain} hover className="p-6 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-[#1D4ED8] flex items-center justify-center mb-4">
                    <wing.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-progix-navy mb-1.5">{wing.domain}</h3>
                  <p className="text-xs font-semibold text-[#E85D22] mb-3">{wing.stacks}</p>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">{wing.focus}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PART 4: Lab Facilities & Mission / Vision */}
      <section className="section-padding bg-slate-50 border-b border-slate-200">
        <div className="container-custom space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Laptop, title: 'Practical Coding Workstations', desc: 'Dedicated offline lab seating configured with modern IDEs, Git, Postman, and runtimes.' },
              { icon: Wifi, title: 'High-Speed Lab Connectivity', desc: '100 Mbps+ leased line connectivity for smooth cloud, API, and package workflows.' },
              { icon: Briefcase, title: 'Live Project Reviews', desc: 'Weekly mentor code reviews, viva preparation, and portfolio deployment guidance.' },
              { icon: BookOpen, title: 'Structured Lab Notes', desc: 'Module-wise assignments, architecture diagrams, and interview preparation sheets.' },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#1D4ED8] flex items-center justify-center mb-3.5">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-progix-navy mb-1.5">{item.title}</h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <Card className="p-7">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-[#1D4ED8]" />
              </div>
              <h3 className="text-xl font-semibold text-progix-navy mb-2.5">ProgiCode&apos;s Mission</h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                To empower students and freshers in Lucknow and Uttar Pradesh with real, production-level coding and
                design skills inside an active software company — making them confident, job-ready builders.
              </p>
            </Card>
            <Card className="p-7">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-[#1D4ED8]" />
              </div>
              <h3 className="text-xl font-semibold text-progix-navy mb-2.5">Our Shared Vision with PROGIX</h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                To bridge academic education and real IT engineering under PROGIX TECHNOLOGIES LLP — cultivating
                skilled developers who ship reliable software for modern businesses.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-14 bg-slate-900 text-white">
        <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold text-white mb-1.5">
              Visit ProgiCode at Our Gomti Nagar, Lucknow Office
            </h2>
            <p className="text-sm text-slate-300">
              Attend a free offline demo class inside PROGIX TECHNOLOGIES LLP and experience our practical labs firsthand.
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
