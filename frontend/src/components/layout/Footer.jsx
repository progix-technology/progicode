import { Link } from 'react-router-dom';
import { Mail, Phone, Globe, MapPin } from 'lucide-react';
import progicodeLogo from '../../assets/progicode-logo.png';
import mcaLogo from '../../assets/organizations/Ministry_of_Corporate_Affairs_India.svg.webp';
import dpiitLogo from '../../assets/organizations/DPIIT-header.png';
import msmeLogo from '../../assets/organizations/500px-MSME_Logo.svg.png';
import updescoOrgLogo from '../../assets/organizations/updesco_logo.png';
import {
  progixTrainingCategories,
  footerColumns,
  companyContactDetails,
} from '../../data/footerData';
import { useCms } from '../../context/CmsContext';

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const defaultSocialLinks = [
  { key: 'twitter', icon: TwitterIcon, href: 'https://twitter.com/progixtechnology', label: 'X (Twitter)' },
  { key: 'facebook', icon: FacebookIcon, href: 'https://facebook.com/progixtechnology', label: 'Facebook' },
  { key: 'instagram', icon: InstagramIcon, href: 'https://instagram.com/progixtechnology', label: 'Instagram' },
  { key: 'linkedin', icon: LinkedinIcon, href: 'https://linkedin.com/company/progixtechnology', label: 'LinkedIn' },
  { key: 'youtube', icon: YoutubeIcon, href: 'https://youtube.com/progixtechnology', label: 'YouTube' },
];

const verifiedOrganizations = [
  { src: mcaLogo, alt: 'Ministry of Corporate Affairs - Government of India', imgClass: 'h-9 sm:h-10' },
  { src: dpiitLogo, alt: 'DPIIT Startup India Recognized', imgClass: 'h-8 sm:h-9' },
  { src: msmeLogo, alt: 'MSME - Micro, Small & Medium Enterprises', imgClass: 'h-10 sm:h-11' },
  { src: updescoOrgLogo, alt: 'UPDESCO Verified', imgClass: 'h-8 sm:h-9' },
];

import { httpsUrl } from '../../utils/httpsUrl';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { siteSettings } = useCms();
  const savedSocial = siteSettings?.socialLinks;
  const activeSocialLinks = savedSocial && Object.keys(savedSocial).length > 0
    ? defaultSocialLinks
        .map((s) => ({ ...s, href: httpsUrl(savedSocial[s.key]) }))
        .filter((s) => Boolean(s.href))
    : defaultSocialLinks;

  return (
    <footer
      className="relative w-full bg-[#F5F6F8] text-slate-700 border-t border-slate-200"
      style={{
        backgroundImage: 'radial-gradient(#cbd5e1 0.8px, transparent 0.8px)',
        backgroundSize: '18px 18px',
      }}
    >
      <div className="w-full bg-[#F5F6F8]/88">
        <div className="w-full px-5 sm:px-8 lg:px-14 pt-7 pb-5">
          {/* 1. CLASSROOM TRAINING & COURSES Directory */}
          <div className="mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-900 mb-2">
              CLASSROOM TRAINING &amp; COURSES (LUCKNOW)
            </h3>
            <div className="space-y-1.5 text-xs leading-relaxed">
              {progixTrainingCategories.map((group) => (
                <div key={group.category} className="flex flex-wrap items-center gap-y-1">
                  <span className="font-semibold text-progix-purple mr-2.5">
                    {group.category}
                  </span>
                  {group.items.map((item, idx) => (
                    <span key={idx} className="inline-flex items-center text-slate-600">
                      <Link to={item.href} className="hover:text-progix-purple transition-colors">
                        {item.label}
                      </Link>
                      {idx < group.items.length - 1 && (
                        <span className="mx-2 text-slate-300" aria-hidden="true">|</span>
                      )}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* 3. Brand Logo + Lucknow Head Office Row */}
          <div className="py-5 border-t border-slate-200/90">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-center md:text-left">
              <div className="flex justify-center md:justify-start">
                <Link
                  to="/"
                  className="inline-flex items-center"
                  aria-label="ProgiCode Training & Development - Home"
                >
                  <img
                    src={progicodeLogo}
                    alt="ProgiCode Training & Development"
                    className="h-14 sm:h-15 w-auto object-contain"
                  />
                </Link>
              </div>

              <div className="text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-800 mb-1.5">
                  {companyContactDetails.officeTitle}
                </p>
                <address className="not-italic text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
                  {companyContactDetails.address}
                </address>
              </div>

              <div className="text-center md:text-right">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-800 mb-1.5">
                  OFFICE HOURS &amp; DEMO MODE
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {companyContactDetails.hours}
                </p>
                <p className="text-xs font-medium text-progix-purple mt-1">
                  Free Demo Classes: Offline Basis Only
                </p>
              </div>
            </div>
          </div>

          {/* 4. Centered 4-Column Links Grid (Matching Reference) */}
          <div className="py-5 border-t border-slate-200/90">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {/* Contact Us */}
              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-2.5">Contact US</h4>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  <li>
                    <a
                      href={companyContactDetails.phoneHref}
                      className="inline-flex items-center justify-center gap-1.5 font-medium text-slate-800 hover:text-progix-purple transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      {companyContactDetails.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={companyContactDetails.emailHref}
                      className="inline-flex items-center justify-center gap-1.5 hover:text-progix-purple transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-emerald-600" />
                      {companyContactDetails.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={companyContactDetails.websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 hover:text-progix-purple transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5 text-progix-purple" />
                      {companyContactDetails.website}
                    </a>
                  </li>
                  <li className="inline-flex items-center justify-center gap-1.5 text-slate-500 pt-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Gomti Nagar, Lucknow, UP</span>
                  </li>
                </ul>
              </div>

              {/* IT Services */}
              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-2.5">IT Services</h4>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {footerColumns.itServices.map((link, index) => (
                    <li key={index}>
                      <Link
                        to={link.href}
                        className="hover:text-progix-purple transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Links / Training */}
              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-2.5">Quick Links</h4>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {footerColumns.trainingLinks.map((link, index) => (
                    <li key={index}>
                      <Link to={link.href} className="hover:text-progix-purple transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Support */}
              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-2.5">Support</h4>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {footerColumns.supportLinks.map((link, index) => (
                    <li key={index}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-progix-purple transition-colors"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link to={link.href} className="hover:text-progix-purple transition-colors">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 5. Verified / Recognized Organizations Row (Footer Only) */}
          <div className="py-4 border-t border-slate-200/90 flex flex-col items-center justify-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Verified &amp; Recognized Organizations
            </span>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {verifiedOrganizations.map((org) => (
                <div
                  key={org.alt}
                  className="h-14 min-w-[132px] sm:min-w-[148px] bg-white border border-slate-200 rounded-xl px-4 py-2 shadow-2xs flex items-center justify-center"
                >
                  <img
                    src={org.src}
                    alt={org.alt}
                    loading="lazy"
                    decoding="async"
                    className={`${org.imgClass} w-auto object-contain`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 6. Legal Info Centered Strip */}
          <div className="py-3.5 border-t border-slate-200 text-center text-[11px] text-slate-600 space-y-1">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
              <span>
                <strong className="font-semibold text-slate-800">Legal Name:</strong> {companyContactDetails.legalName}
              </span>
              <span>
                <strong className="font-semibold text-slate-800">Company Type:</strong> {companyContactDetails.companyType}
              </span>
              <span>
                <strong className="font-semibold text-slate-800">Website:</strong>{' '}
                <a
                  href={companyContactDetails.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-progix-purple"
                >
                  {companyContactDetails.website}
                </a>
              </span>
            </div>
            <div>
              <strong className="font-semibold text-slate-800">Registered Office:</strong> {companyContactDetails.address}
            </div>
          </div>

          {/* 6. Bottom Copyright & Circular Social Icons */}
          <div className="pt-3.5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              &copy; {currentYear} {companyContactDetails.legalName}. All Rights Reserved.
            </p>
            <div className="flex items-center gap-2">
              {activeSocialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white border border-slate-300 flex items-center justify-center text-slate-600 hover:border-progix-purple hover:text-progix-purple transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
