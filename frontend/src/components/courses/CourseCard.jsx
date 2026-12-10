import { Link } from 'react-router-dom';
import { Clock, Monitor, ArrowRight, Layers } from 'lucide-react';
import { Button } from '../common';

export default function CourseCard({ course, showEnquire = true }) {
  const { title, shortDescription, thumbnail, duration, mode, level, skills, projects = [], slug } = course;

  return (
    <article className="group bg-white rounded-xl border border-slate-200 hover:border-slate-300 shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col h-full overflow-hidden">
      {/* Thumbnail */}
      <Link to={`/training/courses/${slug}`} className="relative aspect-[16/10] overflow-hidden bg-slate-100 block">
        <img
          src={thumbnail}
          alt={`${title} classroom training course`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </Link>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
          <span className="font-medium text-progix-purple">{level}</span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Clock className="w-3.5 h-3.5" />
            {duration}
          </span>
        </div>

        <Link to={`/training/courses/${slug}`} className="group/title">
          <h3 className="text-[16px] font-semibold text-progix-navy group-hover/title:text-progix-purple transition-colors mb-2 line-clamp-2 leading-snug">
            {title}
          </h3>
        </Link>

        <p className="text-sm text-slate-600 mb-4 flex-1 line-clamp-2 leading-relaxed">
          {shortDescription}
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-4 text-xs text-slate-500 mb-4 pb-3 border-b border-slate-100">
          <span className="inline-flex items-center gap-1.5">
            <Monitor className="w-3.5 h-3.5 text-slate-400" />
            {mode}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-slate-400" />
            {projects.length || 3} Projects
          </span>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {skills.slice(0, 3).map((skill, index) => (
            <span
              key={index}
              className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium"
            >
              {skill}
            </span>
          ))}
          {skills.length > 3 && (
            <span className="px-2 py-0.5 rounded bg-slate-50 text-slate-500 text-[11px] font-medium border border-slate-200">
              +{skills.length - 3} more
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 mt-auto">
          <Button variant="outline" size="sm" fullWidth asChild>
            <Link to={`/training/courses/${slug}`}>
              Syllabus
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
          {showEnquire && (
            <Button variant="primary" size="sm" fullWidth asChild>
              <Link to={`/training/courses/${slug}#enquiry`}>
                Enquire
              </Link>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
