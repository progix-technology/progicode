import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Code, ExternalLink, Search, Layers, Users, Award } from 'lucide-react';
import { Button, Badge, Card, PageBanner } from '../components/common';
import { projectCategories } from '../data/constants';
import { useCms } from '../context/CmsContext';
import coursesBannerImg from '../assets/banners/courses_page_banner_image.webp';

export default function ProjectsPage() {
  const { siteSettings } = useCms();
  const studentProjects = useMemo(() => siteSettings?.projects || [], [siteSettings?.projects]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    let result =
      selectedCategory === 'All'
        ? studentProjects
        : studentProjects.filter((p) => p.category === selectedCategory);

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (project) =>
          project.title?.toLowerCase().includes(query) ||
          project.description?.toLowerCase().includes(query) ||
          (project.technology || []).some((tech) => tech.toLowerCase().includes(query))
      );
    }

    return result;
  }, [studentProjects, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <PageBanner
        eyebrow="Hands-On Student Portfolio"
        title="Live Projects Built by Our Trainees in Lucknow"
        description="Explore real web and mobile applications developed during classroom training and apprenticeship tracks at ProgiCode."
        breadcrumb={[{ label: 'Student Projects' }]}
        illustration={coursesBannerImg}
        mobileImageFirst
        actions={
          <Button variant="primary" asChild>
            <Link to="/training/book-demo">Book Free Offline Demo</Link>
          </Button>
        }
        stats={[
          { icon: Code, value: `${studentProjects.length}+ Projects`, label: 'Full-Stack & Mobile Apps' },
          { icon: Layers, value: 'Real Tech', label: 'MERN, Django, Flutter & .NET' },
          { icon: Users, value: 'Mentor-Led', label: 'Code Reviews & Git Workflow' },
          { icon: Award, value: 'Portfolio', label: 'GitHub Ready Deliverables' },
        ]}
      />

      {/* Filters */}
      <section className="py-8 bg-white border-b border-progix-navy/10">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            <div className="relative max-w-md w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-progix-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects, technologies..."
                className="input-field pl-12 w-full"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {projectCategories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`badge px-4 py-2 transition-all ${selectedCategory === category
                    ? 'bg-progix-purple text-white'
                    : 'bg-progix-navy/5 text-progix-navy/70 hover:bg-progix-purple/10 hover:text-progix-purple'
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {selectedCategory !== 'All' && (
            <div className="flex items-center gap-2 mt-4">
              <Badge variant="primary" onRemove={() => setSelectedCategory('All')}>
                Category: {selectedCategory}
              </Badge>
              {searchQuery && (
                <Badge variant="blue" onRemove={() => setSearchQuery('')}>
                  Search: {searchQuery}
                </Badge>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-progix-light">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <p className="text-progix-body text-progix-muted">
              Showing <span className="font-semibold text-progix-navy">{filteredProjects.length}</span> projects
            </p>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 bg-progix-purple/10 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-progix-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-progix-navy mb-2">No projects found</h3>
              <p className="text-progix-muted">Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map(project => (
                <Card key={project.id} hover className="p-0 overflow-hidden h-full flex flex-col">
                  <div className="relative aspect-video overflow-hidden group">
                    <img
                      src={project.image}
                      alt={`${project.title} project screenshot`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <Badge variant="primary" size="sm">{project.category}</Badge>
                      <Badge variant="outline" size="sm" className="bg-white/90">Demo Project</Badge>
                    </div>
                    <div className="absolute inset-0 bg-progix-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                      <div className="flex gap-3">
                        <Button variant="primary" size="sm" asChild>
                          <Link to={`/training/projects/${project.id}`}>
                            <ExternalLink className="w-4 h-4" /> View Project
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-card-title font-semibold text-progix-navy mb-2">{project.title}</h3>

                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.technology.slice(0, 5).map((tech, index) => (
                        <Badge key={index} variant="outline" size="sm">{tech}</Badge>
                      ))}
                      {project.technology.length > 5 && (
                        <Badge variant="outline" size="sm">+{project.technology.length - 5} more</Badge>
                      )}
                    </div>

                    <p className="text-body-sm text-progix-muted mb-4 flex-1">{project.description}</p>

                    <div className="pt-4 border-t border-progix-navy/10">
                      <p className="text-xs text-progix-muted mb-2">
                        Batch: <span className="font-medium text-progix-navy">{project.studentBatch}</span>
                      </p>
                      <Button variant="outline" size="sm" fullWidth asChild>
                        <Link to={`/training/projects/${project.id}`}>View Project Details</Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-progix-navy text-white">
        <div className="container-custom text-center">
          <h2 className="text-section font-semibold mb-4">Want to Build Projects Like These?</h2>
          <p className="text-progix-muted/80 max-w-2xl mx-auto mb-8">
            Join our training programs and get hands-on experience building real applications with expert guidance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="secondary" size="lg" asChild>
              <Link to="/training/book-demo">Book Free Demo</Link>
            </Button>
            <Button variant="primary" size="lg" asChild>
              <Link to="/training/courses">Explore Courses</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
