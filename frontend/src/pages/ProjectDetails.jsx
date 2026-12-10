import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Code, Layers, Users, Sparkles } from 'lucide-react';
import { Badge, Button, Card } from '../components/common';
import { useCms } from '../context/CmsContext';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const { siteSettings } = useCms();
  const studentProjects = siteSettings?.projects || [];
  const project = studentProjects.find((p) => String(p.id) === String(id));

  if (!project) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-progix-light">
        <div className="text-center p-8">
          <h1 className="text-3xl font-bold text-progix-navy mb-4">Project Not Found</h1>
          <p className="text-progix-muted mb-8">The student project you are looking for could not be found.</p>
          <Button variant="primary" asChild>
            <Link to="/training/projects">Back to Student Projects</Link>
          </Button>
        </div>
      </div>
    );
  }

  const relatedProjects = studentProjects.filter(p => p.id !== project.id).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-progix-purple/5 via-white to-progix-blue/5">
        <div className="container-custom">
          <Link
            to="/training/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-progix-purple hover:text-progix-purple/80 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Projects
          </Link>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="primary">{project.category}</Badge>
                {project.isDemo && <Badge variant="outline">Demo Showcase Project</Badge>}
              </div>
              <h1 className="text-hero sm:text-[44px] font-semibold text-progix-navy tracking-tight mb-4">
                {project.title}
              </h1>
              <p className="text-lg text-progix-body mb-6">{project.description}</p>
              <div className="flex items-center gap-2 text-sm text-progix-muted mb-6">
                <Users className="w-4 h-4 text-progix-purple" />
                <span>Built by: <strong className="text-progix-navy">{project.studentBatch}</strong></span>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" asChild>
                  <Link to="/training/book-demo">Build This in Training</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/training/courses">Explore Courses</Link>
                </Button>
              </div>
            </div>

            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-card-hover border border-progix-navy/10">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="p-6 lg:col-span-2">
              <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-progix-purple" />
                Key Features Implemented
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {project.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-progix-light">
                    <CheckCircle className="w-5 h-5 text-progix-purple flex-shrink-0" />
                    <span className="font-medium text-progix-navy">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-bold text-progix-navy mb-4 flex items-center gap-2">
                <Code className="w-5 h-5 text-progix-purple" />
                Tech Stack Used
              </h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technology.map((tech, idx) => (
                  <Badge key={idx} variant="primary" size="md">{tech}</Badge>
                ))}
              </div>
              <div className="pt-4 border-t border-progix-navy/10">
                <h3 className="font-semibold text-progix-navy mb-2 flex items-center gap-2 text-sm">
                  <Layers className="w-4 h-4 text-progix-purple" />
                  Want to Build Real Projects?
                </h3>
                <p className="text-sm text-progix-muted mb-4">
                  Every ProgiCode course includes live, mentor-guided capstone projects that strengthen your GitHub portfolio.
                </p>
                <Button variant="primary" size="sm" fullWidth asChild>
                  <Link to="/training/book-demo">Book Free Demo</Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* More Projects */}
      <section className="section-padding bg-progix-light">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-progix-navy mb-8">More Student Projects</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedProjects.map(rel => (
              <Card key={rel.id} hover className="p-0 overflow-hidden flex flex-col">
                <div className="aspect-video overflow-hidden">
                  <img src={rel.image} alt={rel.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <Badge variant="primary" size="sm" className="w-fit mb-2">{rel.category}</Badge>
                  <h3 className="font-semibold text-progix-navy mb-2">{rel.title}</h3>
                  <p className="text-sm text-progix-muted mb-4 flex-1 line-clamp-2">{rel.description}</p>
                  <Button variant="outline" size="sm" fullWidth asChild>
                    <Link to={`/training/projects/${rel.id}`}>View Details</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
