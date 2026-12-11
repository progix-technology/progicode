import { useState, useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import TestimonialCard from './TestimonialCard';

export default function TestimonialSlider({ testimonials, autoPlay = true, interval = 6000 }) {
  const [currentPage, setCurrentPage] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 768) setCardsPerView(1);
      else if (window.innerWidth < 1024) setCardsPerView(2);
      else setCardsPerView(3);
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const totalPages = Math.max(1, Math.ceil(testimonials.length / cardsPerView));

  const next = useCallback(() => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  }, [totalPages]);

  const prev = useCallback(() => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  }, [totalPages]);

  useEffect(() => {
    if (currentPage >= totalPages) setCurrentPage(0);
  }, [currentPage, totalPages]);

  useEffect(() => {
    if (!autoPlay || totalPages <= 1) return;
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [autoPlay, interval, next, totalPages]);

  const startIndex = currentPage * cardsPerView;
  const visibleTestimonials = testimonials.slice(startIndex, startIndex + cardsPerView);

  return (
    <div className="relative testimonials-slider">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 testimonials-grid">
        {visibleTestimonials.map((testimonial, index) => (
          <TestimonialCard key={testimonial.id || startIndex + index} testimonial={testimonial} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-10 testimonials-controls">
          <button
            type="button"
            onClick={prev}
            className="p-2.5 rounded-xl border border-slate-200 bg-white text-progix-navy hover:border-progix-purple hover:text-progix-purple transition-colors shadow-sm"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentPage(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === currentPage
                    ? 'bg-progix-purple w-8'
                    : 'bg-slate-300 w-2.5 hover:bg-progix-purple/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentPage ? 'true' : 'false'}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            className="p-2.5 rounded-xl border border-slate-200 bg-white text-progix-navy hover:border-progix-purple hover:text-progix-purple transition-colors shadow-sm"
            aria-label="Next testimonials"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
