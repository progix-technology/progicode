import { Star, User } from 'lucide-react';
import { Card } from '../common';

export default function TestimonialCard({ testimonial }) {
  const { name, course, batch, rating, text, outcome, company } = testimonial;

  return (
    <Card hover className="p-6 h-full flex flex-col testimonial-card">
      <div className="flex items-center gap-3.5 mb-4">
        <div
          aria-hidden="true"
          className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 text-[#1D4ED8] flex items-center justify-center shrink-0"
        >
          <User className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-semibold text-progix-navy">{name}</h4>
          <p className="text-sm text-progix-muted">{course}</p>
          <p className="text-xs text-progix-muted/60">{batch}</p>
        </div>
      </div>

      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-progix-navy/20'}`}
            aria-hidden="true"
          />
        ))}
      </div>

      <p className="text-body text-progix-body mb-4 flex-1">{text}</p>

      {outcome && (
        <div className="pt-4 border-t border-progix-navy/10">
          <p className="text-sm font-medium text-progix-purple mb-1">{outcome}</p>
          {company && <p className="text-sm text-progix-muted">{company}</p>}
        </div>
      )}
    </Card>
  );
}
