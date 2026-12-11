import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Globe,
  Smartphone,
  Code,
  Search,
  TrendingUp,
  Palette,
  Cpu,
  Phone,
  Layers,
  ShieldCheck,
  Clock,
  Send,
} from 'lucide-react';
import { Button, PageBanner } from '../components/common';
import { ContactForm } from '../components/forms/FormComponents';
import { useCms } from '../context/CmsContext';
import servicesBannerImg from '../assets/banners/it_services_page_banner_image.webp';

const serviceIconMap = {
  'website-development': Globe,
  'android-app-development': Smartphone,
  'custom-software-development': Code,
  'seo-services': Search,
  'digital-marketing': TrendingUp,
  'ui-ux-design': Palette,
  'ai-automations': Cpu,
};

const deliveryProcess = [
  { step: '01', title: 'Discovery & Scope', desc: 'We understand your business workflow, goals, target users, and technical requirements.' },
  { step: '02', title: 'UI/UX & Architecture', desc: 'Wireframes, database schema, and tech stack planning before development begins.' },
  { step: '03', title: 'Agile Engineering', desc: 'Iterative sprint builds with weekly demos, clean code, and thorough QA testing.' },
  { step: '04', title: 'Launch & Support', desc: 'Production deployment, team training, documentation, and ongoing maintenance.' },
];

export default function ServicesPage() {
  const { services: itServices } = useCms();

  return (
    <div className="min-h-screen bg-white">
      <PageBanner
        eyebrow="ProgiCode • IT Solutions & Development"
        title="IT Services & Software Development Company in Lucknow"
        description="From high-converting Websites and Native Android Apps to Custom Billing/CRM/ERP Software, SEO, Digital Marketing, UI/UX Design, and Python AI Automations — our engineering team delivers reliable digital products built for scale."
        breadcrumb={[{ label: 'IT Services' }]}
        illustration={servicesBannerImg}
        mobileImageFirst
        actions={
          <>
            <Button variant="primary" size="lg" asChild>
              <a href="#project-enquiry">
                Request a Project Proposal
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <a
              href="tel:+918953208952"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#1D4ED8]" />
              Talk to Our Team: +91 89532 08952
            </a>
          </>
        }
        stats={[
          { icon: Layers, value: '7 Core', label: 'IT Service Verticals' },
          { icon: Code, value: 'Full-Stack', label: 'Modern Tech Stacks' },
          { icon: ShieldCheck, value: '100%', label: 'Source Code Ownership' },
          { icon: Clock, value: 'Dedicated', label: 'Post-Launch Support' },
        ]}
      />

      {/* Designer IT Services Showcase Grid */}
      <section className="section-padding bg-white border-b border-slate-200">
        <div className="container-custom">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E85D22] mb-2">
              What We Engineer
            </p>
            <h2 className="section-title text-progix-navy">Explore Our Specialized IT Services</h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2">
              Select any service vertical below to inspect detailed deliverables, technology stack, FAQs, and project scope.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {itServices.map((service) => {
              const Icon = serviceIconMap[service.slug] || Globe;
              return (
                <article
                  key={service.slug}
                  className="group relative bg-white rounded-2xl border border-slate-200/90 hover:border-[#1D4ED8]/60 shadow-[0_10px_32px_-12px_rgba(15,23,42,0.10)] hover:shadow-[0_22px_48px_-14px_rgba(29,78,216,0.20)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  {/* Visual Cover Header + Full-Width Top Category Strip */}
                  <Link to={`/services/${service.slug}`} className="relative h-48 w-full overflow-hidden bg-slate-900 block">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-slate-950/30" />

                    {/* Full-Width Slim Top Category Strip */}
                    <div className="absolute inset-x-0 top-0 bg-slate-950/75 backdrop-blur-md border-b border-white/15 px-4 py-2 text-center">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-200">
                        {service.shortTag}
                      </span>
                    </div>

                    {/* Bottom-Left Icon Badge + Bottom-Right Arrow Disc */}
                    <div className="absolute bottom-3.5 inset-x-4 flex items-center justify-between">
                      <span className="w-11 h-11 rounded-xl bg-white/95 backdrop-blur-sm border border-white/40 text-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white shadow-md flex items-center justify-center transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 text-white group-hover:bg-[#E85D22] group-hover:border-[#E85D22] flex items-center justify-center transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <Link to={`/services/${service.slug}`}>
                        <h3 className="text-lg sm:text-[19px] font-semibold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors leading-snug">
                          {service.title}
                        </h3>
                      </Link>

                      <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed mt-2 mb-4">
                        {service.shortDescription}
                      </p>

                      {/* Highlighted Solutions Box */}
                      {(service.solutions || []).length > 0 && (
                        <ul className="space-y-2 p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/75 mb-4">
                          {service.solutions.slice(0, 3).map((sol, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                              <CheckCircle className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0 mt-0.5" />
                              <span>{sol.title}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Multi-Color Tech Stack Chips */}
                    {(service.techStack || []).length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {service.techStack.slice(0, 5).map((tech, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-medium text-slate-700 shadow-2xs"
                          >
                            <img src={tech.icon} alt="" className="w-3.5 h-3.5 object-contain" loading="lazy" />
                            {tech.name}
                          </span>
                        ))}
                        {service.techStack.length > 5 && (
                          <span className="px-2 py-1 rounded-md bg-slate-100 text-[11px] font-semibold text-slate-500">
                            +{service.techStack.length - 5}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Tinted Footer Action Bar */}
                  <div className="px-6 py-4 bg-slate-50/90 border-t border-slate-200/80 flex items-center gap-2.5">
                    <Link
                      to={`/services/${service.slug}`}
                      className="flex-1 py-2.5 px-4 rounded-lg bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </Link>
                    <a
                      href="#project-enquiry"
                      className="py-2.5 px-3.5 rounded-lg bg-white hover:border-[#E85D22] hover:text-[#E85D22] border border-slate-300 text-slate-700 text-xs font-semibold transition-colors"
                    >
                      Get Quote
                    </a>
                  </div>
                </article>
              );
            })}

            {/* Symmetrical 2-Column Custom Proposal Showcase Card Completing the 3x3 Grid */}
            <div className="md:col-span-1 lg:col-span-2 relative rounded-2xl overflow-hidden bg-[#071A30] text-white border border-slate-800 shadow-xl flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.07] pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.7) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />
              <div className="w-full bg-white/10 border-b border-white/10 px-5 py-2 flex items-center justify-between relative z-10">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-300">
                  Custom Architecture &amp; Consultation
                </span>
                <span className="text-[11px] font-medium text-slate-300">Gomti Nagar, Lucknow</span>
              </div>

              <div className="p-7 sm:p-8 relative z-10 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#E85D22]/20 border border-[#E85D22]/40 text-[#FF9F76] text-xs font-semibold mb-4">
                    <Send className="w-3.5 h-3.5" /> Free Technical Proposal Within 24 Hours
                  </div>
                  <h3 className="text-2xl sm:text-[26px] font-semibold text-white tracking-tight leading-snug mb-3">
                    Need a Custom Web Portal, Mobile App, ERP/CRM, or AI Workflow?
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                    Discuss your business workflow directly with our in-house software architects in Lucknow. We provide a clear module breakdown, recommended tech stack, delivery timeline, and transparent quote — with 100% source code ownership.
                  </p>
                </div>

                <div className="grid sm:grid-cols-3 gap-3 pt-2">
                  {[
                    '100% Source-Code Ownership',
                    'Milestone-Based Agile Sprints',
                    'Dedicated Post-Launch Support',
                  ].map((pt) => (
                    <div key={pt} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-xs font-medium text-slate-200">
                      <CheckCircle className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                  <a
                    href="#project-enquiry"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#E85D22] hover:bg-[#d65018] text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    Request a Project Proposal <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="tel:+918953208952"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-sky-300" /> Call +91 89532 08952
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="section-padding bg-slate-50 border-b border-slate-200">
        <div className="container-custom">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-progix-purple mb-2">
              How We Work
            </p>
            <h2 className="section-title text-progix-navy">Our Software Delivery Process</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {deliveryProcess.map((item) => (
              <div key={item.step} className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs">
                <span className="inline-block px-2 py-0.5 rounded bg-blue-50 text-xs font-semibold text-[#1D4ED8] tracking-wider">
                  STEP {item.step}
                </span>
                <h3 className="text-base font-semibold text-progix-navy mt-3 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Enquiry Section */}
      <section className="section-padding bg-white scroll-mt-24" id="project-enquiry">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-progix-purple mb-2">
                Start Your Project
              </p>
              <h2 className="section-title text-progix-navy mb-3">
                Have a Software, App, or AI Automation Idea?
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-6">
                Share your requirements with our engineering team. Our technical architects will review your
                goals and prepare a clear timeline, tech stack recommendation, and cost estimate.
              </p>
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-sm text-slate-700">
                <p className="font-semibold text-progix-navy">Direct Business Enquiry</p>
                <p>
                  Phone:{' '}
                  <a href="tel:+918953208952" className="text-progix-purple font-medium hover:underline">
                    +91 89532 08952
                  </a>
                </p>
                <p>
                  Email:{' '}
                  <a href="mailto:info@progixtechnology.com" className="text-progix-purple font-medium hover:underline">
                    info@progixtechnology.com
                  </a>
                </p>
                <p className="text-xs text-slate-500 pt-1">
                  D-71, Lower Ground Floor, Vibhuti Khand, Gomti Nagar, Lucknow, UP 226010
                </p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ContactForm className="p-6 sm:p-8" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
