import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Filter, BookOpen, Users, Clock, MapPin } from 'lucide-react';
import { Button, Badge, PageBanner } from '../components/common';
import { CourseGrid, CourseFilters } from '../components/courses';
import { BatchCard } from '../components/batches';
import { courseCategories } from '../data/constants';
import { useCms } from '../context/CmsContext';
import coursesBannerImg from '../assets/banners/courses_page_banner_image.webp';

export default function CoursesPage() {
  const navigate = useNavigate();
  const { courses, batches } = useCms();
  const upcomingBatches = useMemo(
    () => batches.filter((b) => b.status !== 'Completed'),
    [batches]
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedMode, setSelectedMode] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredCourses = useMemo(() => {
    let result = courses;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.title?.toLowerCase().includes(q) ||
          c.shortDescription?.toLowerCase().includes(q) ||
          (c.skills || []).some((s) => s.toLowerCase().includes(q))
      );
    }

    if (selectedCategories.length > 0) {
      result = result.filter(course => selectedCategories.includes(course.category));
    }

    if (selectedLevels.length > 0) {
      result = result.filter(course => selectedLevels.includes(course.level));
    }

    if (selectedMode) {
      result = result.filter(course => course.mode === selectedMode);
    }

    return result;
  }, [courses, searchQuery, selectedCategories, selectedLevels, selectedMode]);

  const activeFiltersCount = selectedCategories.length + selectedLevels.length + (selectedMode ? 1 : 0);

  const handleCategoryToggle = (categoryId) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleLevelToggle = (level) => {
    setSelectedLevels(prev =>
      prev.includes(level)
        ? prev.filter(l => l !== level)
        : [...prev, level]
    );
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedLevels([]);
    setSelectedMode('');
  };

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <PageBanner
        eyebrow="ProgiCode • Course Catalog"
        title="Job-Oriented IT Courses & Classroom Training in Lucknow"
        description={`Choose from ${courses.length} job-oriented classroom training courses with structured syllabus, daily coding labs, live projects, and official certification.`}
        breadcrumb={[{ label: 'Courses' }]}
        illustration={coursesBannerImg}
        mobileImageFirst
        actions={
          <>
            <Button variant="primary" asChild>
              <Link to="/training/book-demo">Book Free Offline Demo</Link>
            </Button>
            <Button variant="outline" asChild>
              <a href="#batches">Upcoming Batches</a>
            </Button>
          </>
        }
        stats={[
          { icon: BookOpen, value: `${courses.length} Courses`, label: 'Web, App, AI, Design & SEO' },
          { icon: Clock, value: '3–4 Months', label: 'Weekday & Weekend Batches' },
          { icon: Users, value: '15–20', label: 'Students per Classroom' },
          { icon: MapPin, value: 'Offline', label: 'Gomti Nagar, Lucknow' },
        ]}
      />

      {/* Search & Filters */}
      <section className="py-8 bg-white border-b border-progix-navy/10">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            <div className="relative max-w-md w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-progix-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses, technologies..."
                className="input-field pl-12 w-full"
              />
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setShowFilters(!showFilters)} className="hidden lg:flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge variant="primary" size="sm">{activeFiltersCount}</Badge>
                )}
              </Button>
              <Button variant="secondary" onClick={() => setShowFilters(!showFilters)} className="lg:hidden flex-1">
                <Filter className="w-4 h-4 mr-2" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge variant="primary" size="sm">{activeFiltersCount}</Badge>
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <CourseFilters
              onFilterChange={(filters) => {
                setSelectedCategories(filters.categories || []);
                setSelectedLevels(filters.levels || []);
                setSelectedMode(filters.mode || '');
              }}
              initialFilters={{
                categories: selectedCategories,
                levels: selectedLevels,
                mode: selectedMode,
              }}
            />
          )}

          {/* Active Filter Tags - Desktop */}
          <div className="hidden lg:flex flex-wrap gap-2 mt-4">
            {selectedCategories.map(catId => {
              const cat = courseCategories.find(c => c.id === catId);
              return (
                <Badge key={catId} variant="blue" onRemove={() => handleCategoryToggle(catId)}>
                  {cat?.name || catId}
                </Badge>
              );
            })}
            {selectedLevels.map(level => (
              <Badge key={level} variant="green" onRemove={() => handleLevelToggle(level)}>
                {level}
              </Badge>
            ))}
            {selectedMode && (
              <Badge key="mode" variant="pink" onRemove={() => setSelectedMode('')}>
                {selectedMode}
              </Badge>
            )}
            {activeFiltersCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                Clear All
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="section-padding bg-progix-light">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-progix-body text-progix-muted">
                Showing <span className="font-semibold text-progix-navy">{filteredCourses.length}</span> of{' '}
                <span className="font-semibold text-progix-navy">{courses.length}</span> courses
              </p>
            </div>
          </div>

          <CourseGrid courses={filteredCourses} showEnquire={true} />
        </div>
      </section>

      {/* Upcoming Batches */}
      <section className="section-padding bg-white scroll-mt-24" id="batches">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="primary" className="mb-3">Classroom Schedule</Badge>
            <h2 className="section-title text-progix-navy">Upcoming Batches</h2>
            <p className="section-subtitle">
              Join our upcoming weekday and weekend batches at our Gomti Nagar, Lucknow center.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingBatches.map((batch, index) => (
              <BatchCard
                key={batch.id || batch._id || batch.slug || `batch-${index}`}
                batch={batch}
                onEnquire={() => navigate(`/training/courses/${batch.courseSlug}#enquiry`)}
                onBookDemo={() => navigate('/training/book-demo')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-progix-navy text-white">
        <div className="container-custom text-center">
          <h2 className="text-section font-semibold mb-4">Still Not Sure Which Course?</h2>
          <p className="text-progix-muted/80 max-w-2xl mx-auto mb-8">
            Book a free offline counselling session at our Lucknow center and our experts will help you choose the right path based on your background and goals.
          </p>
          <Button variant="secondary" size="lg" asChild>
            <Link to="/training/book-demo">Book Free Offline Counselling</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
