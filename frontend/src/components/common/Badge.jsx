import { X } from 'lucide-react';

const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  dot = false,
  dotColor,
  onRemove,
  ...props
}) => {
  const variants = {
    default: 'bg-slate-100 text-slate-700',
    primary: 'bg-blue-50 text-progix-purple border border-blue-200/80',
    blue: 'bg-blue-50 text-blue-700 border border-blue-200/70',
    pink: 'bg-pink-50 text-pink-700 border border-pink-200/70',
    green: 'bg-emerald-50 text-emerald-700 border border-emerald-200/70',
    yellow: 'bg-amber-50 text-amber-700 border border-amber-200/70',
    red: 'bg-red-50 text-red-700 border border-red-200/70',
    gray: 'bg-slate-100 text-slate-600',
    outline: 'border border-slate-200 text-slate-700 bg-white',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-[11px]',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-3 py-1 text-xs',
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 font-medium rounded-md
        ${variants[variant] || variants.default} ${sizes[size] || sizes.md} ${className}
      `}
      {...props}
    >
      {dot && (
        <span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: dotColor || 'currentColor' }}
        />
      )}
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-0.5 p-0.5 rounded hover:bg-black/10 transition-colors"
          aria-label="Remove filter"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  );
};

export default Badge;
