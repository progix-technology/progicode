import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Clock, Globe, ChevronRight } from 'lucide-react';
import { Button, Card, PageBanner } from '../components/common';
import { ContactForm } from '../components/forms/FormComponents';
import { useCms } from '../context/CmsContext';
import contactBannerImg from '../assets/banners/contact_page_banner_image.webp';

const contactInfo = [
  { icon: MapPin, title: 'Visit Us', details: 'D-71, Lower Ground Floor, Vibhuti Khand, Gomti Nagar, Lucknow, UP 226010', link: 'https://maps.google.com/?q=D-71,+Vibhuti+Khand,+Gomti+Nagar,+Lucknow', external: true },
  { icon: Mail, title: 'Email Us', details: 'info@progixtechnology.com', link: 'mailto:info@progixtechnology.com', external: false },
  { icon: Phone, title: 'Call Us', details: '+91 89532 08952', link: 'tel:+918953208952', external: false },
  { icon: Clock, title: 'Office Hours', details: 'Mon-Sat: 10:00 AM - 6:00 PM\nSunday: Closed', link: null, external: false },
];

const mainSiteLinks = [
  { label: 'Main Company Website', href: 'https://progixtechnology.com/', icon: Globe },
  { label: 'About PROGIX TECHNOLOGIES LLP', href: 'https://progixtechnology.com/about/', icon: ChevronRight },
  { label: 'IT Services', href: 'https://progixtechnology.com/services/', icon: ChevronRight },
  { label: 'Company Contact', href: 'https://progixtechnology.com/contact/', icon: ChevronRight },
];

export default function ContactPage() {
  const { siteSettings } = useCms();
  const generalFAQs = (siteSettings?.faqs || []).map((f, i) => ({
    id: f._id || i + 1,
    question: f.q || f.question,
    answer: f.a || f.answer,
  }));
  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <PageBanner
        eyebrow="ProgiCode • Contact"
        title="Contact ProgiCode, Lucknow"
        description="Have questions about our IT courses, 3 & 6 months apprenticeship programs, or custom software & IT services? Reach out to our Gomti Nagar, Lucknow office."
        breadcrumb={[{ label: 'Contact Us' }]}
        illustration={contactBannerImg}
        mobileImageFirst
        actions={
          <>
            <Button variant="primary" asChild>
              <a href="tel:+918953208952">Call +91 89532 08952</a>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/training/book-demo">Book Free Offline Demo</Link>
            </Button>
          </>
        }
        stats={[
          { icon: Phone, value: '+91 89532 08952', label: 'Direct Admissions & Services' },
          { icon: Mail, value: '24 Hours', label: 'Email Response Time' },
          { icon: Clock, value: '10 AM – 6 PM', label: 'Mon – Sat (Sun Closed)' },
          { icon: MapPin, value: 'Gomti Nagar', label: 'Vibhuti Khand, Lucknow' },
        ]}
      />

      {/* Contact Info & Form */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="section-title">Contact Information</h2>
              <p className="section-subtitle mt-4">We'd love to hear from you. Choose your preferred way to connect.</p>

              <div className="space-y-6 mt-8">
                {contactInfo.map((item, index) => (
                  <Card key={index} hover className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-progix-purple/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-6 h-6 text-progix-purple" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-progix-navy mb-1">{item.title}</h3>
                        <p className="text-progix-body text-progix-muted whitespace-pre-line">{item.details}</p>
                        {item.link && (
                          <a
                            href={item.link}
                            target={item.external ? '_blank' : '_self'}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            className="inline-flex items-center gap-1.5 mt-2 text-sm font-medium text-progix-purple hover:text-progix-purple/80 transition-colors"
                          >
                            {item.external ? 'Open in Maps' : 'Contact Now'}
                            <ChevronRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Main Site Links */}
              <div className="mt-10 p-6 bg-progix-light rounded-2xl">
                <h3 className="font-semibold text-progix-navy mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-progix-purple" />
                  Main Company Website
                </h3>
                <p className="text-progix-body text-progix-muted mb-4">
                  Visit our main website for IT services, company information, and corporate inquiries.
                </p>
                <div className="space-y-2">
                  {mainSiteLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-progix-body text-progix-navy/80 hover:text-progix-purple transition-colors"
                    >
                      <link.icon className="w-4 h-4" />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="p-6 lg:p-8">
                <h2 className="text-xl font-bold text-progix-navy mb-2">Send Us a Message</h2>
                <p className="text-progix-muted mb-6">Fill the form below and we'll get back to you within 24 hours.</p>
                <ContactForm />
              </Card>

              {/* Quick Actions */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <Button variant="outline" asChild className="h-14">
                  <Link to="/training/book-demo">Book Free Offline Demo</Link>
                </Button>
                <Button variant="primary" asChild className="h-14">
                  <Link to="/training/courses">Explore Courses</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-progix-light">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="section-title">Our Location</h2>
            <p className="section-subtitle">Visit our training center in the heart of Gomti Nagar, Lucknow</p>
          </div>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-lg max-w-5xl mx-auto">
            <iframe
              src="https://maps.google.com/maps?q=D-71,+Vibhuti+Khand,+Gomti+Nagar,+Lucknow,+Uttar+Pradesh+226010&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="ProgiCode Training Center Location"
            />
          </div>

          <div className="mt-6 text-center">
            <p className="text-progix-body text-progix-muted mb-4">
              D-71, Lower Ground Floor, Vibhuti Khand, Gomti Nagar, Lucknow, UP 226010
            </p>
            <a
              href="https://maps.google.com/?q=D-71,+Vibhuti+Khand,+Gomti+Nagar,+Lucknow"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-progix-purple font-medium hover:underline"
            >
              <MapPin className="w-5 h-5" />
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-white" id="faqs">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Quick answers to common questions.</p>
          </div>

          <div className="space-y-3">
            {generalFAQs.map((faq) => (
              <details key={faq.id} className="group border border-progix-navy/10 rounded-xl overflow-hidden bg-white">
                <summary className="p-5 flex items-center justify-between cursor-pointer list-none">
                  <span className="font-medium text-progix-navy pr-4">{faq.question}</span>
                  <svg className="w-5 h-5 text-progix-muted transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5 pt-3 text-progix-body border-t border-progix-navy/10">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-progix-navy text-white">
        <div className="container-custom text-center">
          <h2 className="text-section font-semibold mb-4">Still Have Questions?</h2>
          <p className="text-progix-muted/80 max-w-2xl mx-auto mb-8">
            Our team is ready to help. Call us, email us, or visit our centre for a personal consultation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+918953208952" className="inline-flex items-center gap-2 px-8 py-3.5 text-button font-semibold text-progix-purple bg-white rounded-xl hover:bg-gray-100 transition-all">
              <Phone className="w-5 h-5" />
              Call Now: +91 89532 08952
            </a>
            <Button variant="secondary" size="lg" asChild>
              <Link to="/training/book-demo">Book Free Demo</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
