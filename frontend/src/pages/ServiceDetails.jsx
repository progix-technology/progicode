import { useParams, Link } from 'react-router-dom';
import { useMemo } from 'react';
import {
  ArrowRight,
  CheckCircle,
  Code2,
  Layers,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { Button, Card, PageBanner } from '../components/common';
import { ContactForm } from '../components/forms/FormComponents';
import { useCms } from '../context/CmsContext';

export default function ServiceDetailsPage() {
  const { slug } = useParams();
  const { services } = useCms();
  const service = useMemo(() => services.find((s) => s.slug === slug), [services, slug]);
  const relatedServices = useMemo(
    () => services.filter((s) => s.slug !== slug).slice(0, 3),
    [services, slug]
  );

  if (!service) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-slate-50 px-4">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-semibold text-progix-navy mb-3">Service Not Found</h1>
          <p className="text-sm text-slate-600 mb-6">
            The IT service page you are looking for does not exist.
          </p>
          <Button variant="primary" asChild>
            <Link to="/services">View All IT Services</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <PageBanner
        eyebrow={`ProgiCode • ${service.shortTag}`}
        title={`${service.title} in Lucknow`}
        description={service.heroDescription}
        breadcrumb={[
          { label: 'IT Services', href: '/services' },
          { label: service.title },
        ]}
        image={service.image}
        imageAlt={service.title}
        mobileImageFirst
        actions={
          <>
            <Button variant="primary" size="lg" asChild>
              <a href="#service-enquiry">
                Get a Free Quote
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <a
              href="tel:+918953208952"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#1D4ED8]" />
              +91 89532 08952
            </a>
          </>
        }
      />

      {/* Main Content + Sidebar */}
      <section className="section-padding bg-slate-50 border-b border-slate-200">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Left Main Details */}
            <div className="lg:col-span-8 space-y-10">
              {/* Tech Stack */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7">
                <h2 className="text-lg font-semibold text-progix-navy mb-2 flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-progix-purple" />
                  Technologies &amp; Tools We Use
                </h2>
                <p className="text-sm text-slate-600 mb-5">
                  Production-tested stack used by our engineers for {service.title.toLowerCase()}.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {service.techStack.map((tech, idx) => (
                    <div
                      key={idx}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm font-medium text-progix-navy"
                    >
                      <img src={tech.icon} alt={tech.name} className="w-4 h-4 object-contain" loading="lazy" />
                      <span>{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Solutions / Capabilities */}
              <div>
                <h2 className="text-xl font-semibold text-progix-navy mb-5 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-progix-purple" />
                  What We Deliver in {service.title}
                </h2>
                <div className="grid sm:grid-cols-2 gap-5">
                  {service.solutions.map((sol, idx) => (
                    <Card key={idx} className="p-5 bg-white">
                      <h3 className="text-base font-semibold text-progix-navy mb-2">{sol.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{sol.desc}</p>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Key Deliverables */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7">
                <h2 className="text-lg font-semibold text-progix-navy mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-progix-purple" />
                  Key Project Deliverables
                </h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {service.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle className="w-4 h-4 text-progix-purple shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service FAQs */}
              {service.faqs?.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold text-progix-navy mb-4">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-2.5">
                    {service.faqs.map((faq, idx) => (
                      <details
                        key={idx}
                        className="group border border-slate-200 rounded-lg overflow-hidden bg-white"
                      >
                        <summary className="px-5 py-4 flex items-center justify-between cursor-pointer list-none">
                          <span className="text-sm font-medium text-progix-navy pr-4">{faq.q}</span>
                          <svg
                            className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </summary>
                        <div className="px-5 pb-4 pt-3 text-sm text-slate-600 border-t border-slate-100 leading-relaxed">
                          <p>{faq.a}</p>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Enquiry Form */}
            <div className="lg:col-span-4 scroll-mt-28" id="service-enquiry">
              <div className="sticky top-28 space-y-5">
                <Card className="p-6 bg-white">
                  <h3 className="text-base font-semibold text-progix-navy mb-1.5">
                    Enquire for {service.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-5">
                    Share your project details and our technical team will get back to you within 24 hours.
                  </p>
                  <ContactForm className="border-0 shadow-none p-0" />
                </Card>

                <div className="p-5 rounded-xl bg-slate-900 text-white">
                  <p className="text-sm font-semibold mb-1">Need a Quick Consultation?</p>
                  <p className="text-xs text-slate-300 mb-3">
                    Call our Lucknow office (Mon – Sat, 10:00 AM – 6:00 PM) to discuss your project directly.
                  </p>
                  <a
                    href="tel:+918953208952"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-white"
                  >
                    <Phone className="w-4 h-4" />
                    +91 89532 08952
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other IT Services */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="text-xl font-semibold text-progix-navy">Explore Other IT Services</h2>
            <Button variant="outline" size="sm" asChild>
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Card key={rel.slug} hover className="p-5 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-medium text-progix-purple">{rel.shortTag}</span>
                  <h3 className="text-base font-semibold text-progix-navy mt-1 mb-2">{rel.title}</h3>
                  <p className="text-sm text-slate-600 line-clamp-2 mb-4">{rel.shortDescription}</p>
                </div>
                <Link
                  to={`/services/${rel.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-progix-purple hover:underline"
                >
                  View Service Details <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
