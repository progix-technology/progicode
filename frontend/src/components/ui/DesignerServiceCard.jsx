import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function DesignerServiceCard({ service }) {
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <Link
      to={`/services/${service.slug}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((c) => ({ ...c, active: false }))}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-slate-900 h-full min-h-[350px] shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 ring-1 ring-slate-200/80 hover:ring-blue-400/60"
    >
      {/* Full-bleed background photograph */}
      <img
        src={service.image}
        alt={service.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Rich editorial dark gradient scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-950/20 group-hover:via-slate-950/50 transition-colors duration-300"
      />

      {/* Interactive cursor spotlight sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${coords.x}% ${coords.y}%, rgba(56, 189, 248, 0.22), transparent 70%)`,
        }}
      />

      {/* Subtle inner glass hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15 group-hover:ring-white/30 transition-all"
      />

      {/* Top Full-Width Slim Category Strip */}
      <div className="relative z-10 w-full bg-slate-950/75 backdrop-blur-md border-b border-white/15 px-4 py-2 text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-200">
          {service.shortTag}
        </span>
      </div>

      {/* Bottom Editorial Content Panel */}
      <div className="relative z-10 p-5 flex flex-col">
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-300 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 mb-1">
          View Service Details &rarr;
        </span>

        <h3 className="text-lg font-semibold text-white tracking-tight leading-snug group-hover:text-sky-200 transition-colors">
          {service.title}
        </h3>

        <p className="mt-2 text-xs sm:text-[13px] text-slate-300 leading-relaxed line-clamp-2">
          {service.shortDescription}
        </p>

        {/* Footer Strip: Overlapping Tech Logo Discs + Circular Arrow */}
        <div className="mt-4 pt-3.5 border-t border-white/15 flex items-center justify-between gap-3">
          <div className="flex items-center">
            <div className="flex -space-x-1.5">
              {service.techStack.slice(0, 4).map((tech, idx) => (
                <span
                  key={idx}
                  title={tech.name}
                  className="w-7 h-7 rounded-full bg-white ring-2 ring-slate-950/80 flex items-center justify-center p-1.5 shadow-xs transition-transform duration-200 group-hover:scale-105"
                >
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </span>
              ))}
            </div>
            {service.techStack.length > 4 && (
              <span className="ml-2 text-[11px] font-medium text-slate-300">
                +{service.techStack.length - 4}
              </span>
            )}
          </div>

          <span className="w-9 h-9 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center transition-all duration-300 group-hover:bg-[#1D4ED8] group-hover:border-[#1D4ED8] group-hover:scale-110 shrink-0">
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default DesignerServiceCard;
