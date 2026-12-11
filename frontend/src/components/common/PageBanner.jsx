import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumb = [],
  actions,
  image,
  illustration,
  imageAlt = '',
  children,
  mobileImageFirst = false,
}) {
  const hasRightSlot = Boolean(children || image || illustration);

  return (
    <section className={`page-banner ${mobileImageFirst ? 'page-banner-mobile-image-first' : ''} relative w-full overflow-hidden bg-slate-50 border-b border-slate-200 lg:h-[385px] flex items-center`}>
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-45 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      {/* Clean geometric royal-blue accent corner */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-0 right-0 w-48 h-48 bg-[#1D4ED8]/8 pointer-events-none"
        style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}
      />

      <div className="container-custom relative w-full py-9 sm:py-11 lg:py-0">
        {mobileImageFirst && (
          <div className="page-banner-mobile-prelude lg:hidden mb-4">
            {breadcrumb.length > 0 && (
              <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs text-slate-500 mb-3">
                <Link to="/" className="hover:text-progix-purple transition-colors">Home</Link>
                {breadcrumb.map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    {item.href ? (
                      <Link to={item.href} className="hover:text-progix-purple transition-colors">{item.label}</Link>
                    ) : (
                      <span className="font-medium text-slate-800">{item.label}</span>
                    )}
                  </span>
                ))}
              </nav>
            )}
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-progix-purple">
                {eyebrow}
              </p>
            )}
          </div>
        )}
        <div className={hasRightSlot ? 'grid lg:grid-cols-12 gap-8 lg:gap-10 items-center' : 'max-w-3xl'}>
          {/* Left Content */}
          <div className={`${hasRightSlot ? 'lg:col-span-7' : ''} motion-reveal-left`}>
            {breadcrumb.length > 0 && (
              <nav aria-label="Breadcrumb" className={`page-banner-breadcrumb flex items-center flex-wrap gap-1.5 text-xs text-slate-500 mb-3 ${mobileImageFirst ? 'hidden lg:flex' : ''}`}>
                <Link to="/" className="hover:text-progix-purple transition-colors">
                  Home
                </Link>
                {breadcrumb.map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    {item.href ? (
                      <Link to={item.href} className="hover:text-progix-purple transition-colors">
                        {item.label}
                      </Link>
                    ) : (
                      <span className="font-medium text-slate-800">{item.label}</span>
                    )}
                  </span>
                ))}
              </nav>
            )}

            {eyebrow && (
              <p className={`page-banner-eyebrow text-xs font-semibold uppercase tracking-[0.14em] text-progix-purple mb-2.5 ${mobileImageFirst ? 'hidden lg:block' : ''}`}>
                {eyebrow}
              </p>
            )}

            <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold text-progix-navy tracking-tight leading-[1.15] mb-3.5">
              {title}
            </h1>

            {description && (
              <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {description}
              </p>
            )}

            {actions && <div className="flex flex-wrap items-center gap-3 mt-6">{actions}</div>}
          </div>

          {/* Right Panel: Floating Illustration, Framed Photo, or Custom Slot */}
          {hasRightSlot && (
            <div className="lg:col-span-5 flex items-center justify-center lg:justify-end motion-reveal-right">
              {children ? (
                children
              ) : illustration ? (
                <div className="h-[220px] sm:h-[260px] lg:h-[290px] w-full flex items-center justify-center lg:justify-end">
                  <img
                    src={illustration}
                    alt={imageAlt || title}
                    className="max-h-full w-full max-w-[450px] object-contain"
                  />
                </div>
              ) : (
                <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                  <img
                    src={image}
                    alt={imageAlt || title}
                    className="w-full h-[220px] sm:h-[250px] object-cover"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
