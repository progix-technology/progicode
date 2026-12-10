import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const DISC = 56;
const BLOCK = 70;
const FILLET = 24;

export function NotchedProjectCard({
  href = '#',
  title,
  description,
  image,
  imageAlt = '',
  badge,
  tags = [],
  dim = 0,
  monochrome = false,
  surface = '#ffffff',
  accent = '#1D4ED8',
  accentForeground = '#ffffff',
  className = '',
}) {
  const isExternal = href.startsWith('http');
  const Wrapper = isExternal ? 'a' : Link;
  const wrapperProps = isExternal
    ? { href, target: '_blank', rel: 'noopener noreferrer' }
    : { to: href };

  const tone = monochrome
    ? 'grayscale transition-[filter,transform] duration-500 group-hover:grayscale-0 group-focus-visible:grayscale-0'
    : 'transition-transform duration-500';

  return (
    <Wrapper
      {...wrapperProps}
      className={`group flex flex-col rounded-[24px] outline-none focus-visible:ring-2 focus-visible:ring-progix-purple focus-visible:ring-offset-4 ${className}`}
    >
      <div className="relative">
        {/* Cover */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-slate-100">
          <img
            src={image}
            alt={imageAlt || title}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover ${tone} group-hover:scale-[1.04]`}
          />
          {dim > 0 && (
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ backgroundColor: `rgb(0 0 0 / ${dim})` }}
            />
          )}
          {badge && (
            <div className="pointer-events-none absolute inset-x-0 top-0 bg-slate-950/75 backdrop-blur-md border-b border-white/15 px-4 py-2 text-center">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white">
                {badge}
              </span>
            </div>
          )}
        </div>

        {/* Bottom-right notch block */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0"
          style={{
            width: BLOCK,
            height: BLOCK,
            borderTopLeftRadius: BLOCK - DISC / 2,
            background: surface,
          }}
        />

        {/* Concave fillets meeting cover edges */}
        {[
          { bottom: BLOCK, right: 0 },
          { bottom: 0, right: BLOCK },
        ].map((pos, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="absolute"
            style={{
              ...pos,
              width: FILLET,
              height: FILLET,
              background: `radial-gradient(circle at top left, transparent ${FILLET - 0.5}px, ${surface} ${FILLET}px)`,
            }}
          />
        ))}

        {/* Arrow disc nested in notch */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 flex items-center justify-center rounded-full bg-slate-100 text-slate-800 border border-slate-200/80 transition-all duration-300 group-hover:scale-105 group-hover:border-transparent group-hover:bg-[var(--card-accent)] group-hover:text-[var(--card-accent-fg)]"
          style={{
            width: DISC,
            height: DISC,
            '--card-accent': accent,
            '--card-accent-fg': accentForeground,
          }}
        >
          <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold tracking-tight text-progix-navy group-hover:text-progix-purple transition-colors line-clamp-1">
        {title}
      </h3>

      {description && (
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 line-clamp-2">
          {description}
        </p>
      )}

      {tags.length > 0 && (
        <ul className="mt-3.5 flex flex-wrap gap-1.5">
          {tags.map((t, i) => (
            <li
              key={`${t}-${i}`}
              className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-700"
            >
              {t}
            </li>
          ))}
        </ul>
      )}
    </Wrapper>
  );
}

export default NotchedProjectCard;
