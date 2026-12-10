import CourseCard from './CourseCard';

export default function CourseGrid({ courses, showEnquire = true }) {
  if (!courses || courses.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 mx-auto mb-4 bg-progix-purple/10 rounded-2xl flex items-center justify-center">
          <svg className="w-8 h-8 text-progix-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-progix-navy mb-2">No courses found</h3>
        <p className="text-progix-muted">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" role="list">
      {courses.map((course) => (
        <CourseCard
          key={course.slug || course.id}
          course={course}
          showEnquire={showEnquire}
        />
      ))}
    </div>
  );
}
