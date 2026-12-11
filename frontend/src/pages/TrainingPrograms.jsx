import { useParams, Link } from 'react-router-dom';
import { useMemo } from 'react';
import { ChevronRight, Clock, Monitor, Users, MapPin, Award, BookOpen, Code, Target, CheckCircle } from 'lucide-react';
import { Button, Card, Badge, PageBanner } from '../components/common';
import { EnquiryForm } from '../components/forms/FormComponents';
import { useCms } from '../context/CmsContext';
import trainingBannerImg from '../assets/banners/training_page_banner_image.webp';

export default function TrainingProgramsPage() {
  const { slug } = useParams();
  const { programs: trainingPrograms, courses } = useCms();
  const program = useMemo(
    () => (slug ? trainingPrograms.find((p) => p.slug === slug) : null),
    [slug, trainingPrograms]
  );

  if (slug) {

    if (!program) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-progix-light">
          <div className="text-center p-8">
            <h1 className="text-3xl font-bold text-progix-navy mb-4">Program Not Found</h1>
            <Button variant="primary" asChild>
              <Link to="/training/programs">Back to Programs</Link>
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen">
        {/* Program Hero */}
        <PageBanner
          eyebrow="ProgiCode • Specialized Track"
          title={`${program.title} in Lucknow`}
          description={program.description}
          breadcrumb={[
            { label: 'Training Programs', href: '/training/programs' },
            { label: program.title },
          ]}
          image={program.image}
          imageAlt={program.title}
          actions={
            <>
              <Button variant="primary" asChild>
                <Link to="/training/book-demo">Book Free Offline Demo</Link>
              </Button>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 px-2">
                <Clock className="w-4 h-4 text-progix-purple" />
                {program.duration} &bull; {program.mode}
              </span>
            </>
          }
        />

        <div className="container-custom py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              {/* Who Can Apply */}
              <section>
                <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                  <Users className="w-6 h-6 text-progix-purple" />
                  Who Can Apply
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {program.eligibility.map((item, index) => (
                    <Card key={index} className="p-4 bg-progix-light/50">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-progix-purple" />
                        <span className="text-progix-body">{item}</span>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Technologies */}
              <section>
                <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                  <Code className="w-6 h-6 text-progix-purple" />
                  Technologies Covered
                </h2>
                <div className="flex flex-wrap gap-2">
                  {program.technologies.map((tech, index) => (
                    <Badge key={index} variant="primary">{tech}</Badge>
                  ))}
                </div>
              </section>

              {/* Learning Outcomes */}
              <section>
                <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                  <Target className="w-6 h-6 text-progix-purple" />
                  Learning Outcomes
                </h2>
                <ul className="space-y-3">
                  {program.outcomes.map((outcome, index) => (
                    <li key={index} className="flex items-start gap-3 p-4 bg-progix-light rounded-xl">
                      <div className="w-10 h-10 bg-progix-purple/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-5 h-5 text-progix-purple" />
                      </div>
                      <span className="text-progix-body pt-1">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Methodology */}
              <section>
                <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-progix-purple" />
                  Training Methodology
                </h2>
                <ol className="space-y-4">
                  {program.methodology.map((method, index) => (
                    <li key={index} className="flex items-start gap-4 p-4 bg-white border border-progix-navy/10 rounded-xl">
                      <span className="w-8 h-8 bg-progix-purple text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-progix-body pt-1">{method}</span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Highlights */}
              <section>
                <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                  <Award className="w-6 h-6 text-progix-purple" />
                  Program Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {program.highlights.map((highlight, index) => (
                    <Card key={index} className="p-4 bg-progix-light/50">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-progix-purple" />
                        <span className="text-progix-body">{highlight}</span>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Related Courses */}
              <section>
                <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-progix-purple" />
                  Relevant Courses
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {courses.slice(0, 4).map(course => (
                    <Card key={course.slug} hover className="p-4">
                      <Link to={`/training/courses/${course.slug}`} className="block">
                        <h3 className="font-semibold text-progix-navy mb-1">{course.title}</h3>
                        <p className="text-sm text-progix-muted">{course.duration} • {course.mode}</p>
                      </Link>
                    </Card>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Registration Card */}
                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-progix-navy mb-2">Register Your Interest</h3>
                  <p className="text-sm text-progix-muted mb-4">
                    Fill the form and our team will contact you with complete details, batch dates, and registration process.
                  </p>
                  <EnquiryForm className="border-0 shadow-none p-0" />
                </Card>

                {/* Quick Info */}
                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-progix-navy mb-4">Quick Information</h3>
                  <dl className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-progix-muted">Duration</dt>
                      <dd className="font-medium text-progix-navy">{program.duration}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-progix-muted">Timing</dt>
                      <dd className="font-medium text-progix-navy">{program.timing}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-progix-muted">Mode</dt>
                      <dd className="font-medium text-progix-navy">{program.mode}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-progix-muted">Location</dt>
                      <dd className="font-medium text-progix-navy">Lucknow Center</dd>
                    </div>
                  </dl>
                </Card>

                {/* CTA */}
                <div className="bg-progix-purple text-white p-6 rounded-2xl text-center">
                  <h3 className="font-semibold text-lg mb-2">Have Questions?</h3>
                  <p className="text-progix-purple/80 text-sm mb-4">Call us or book a free counselling session</p>
                  <div className="space-y-2">
                    <Button variant="secondary" fullWidth asChild>
                      <Link to="/training/book-demo">Book Free Counselling</Link>
                    </Button>
                    <a href="tel:+918953208952" className="block text-white hover:underline">
                      +91 89532 08952
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Programs Listing Page
  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <PageBanner
        eyebrow="Academic & Career Tracks"
        title="Specialized IT Training Programs in Lucknow"
        description="Choose from 6 structured offline training programs designed for B.Tech, BCA, MCA, Diploma students, and graduates in Lucknow."
        breadcrumb={[{ label: 'Training Programs' }]}
        illustration={trainingBannerImg}
        mobileImageFirst
        actions={
          <>
            <Button variant="primary" asChild>
              <Link to="/training/book-demo">Book Free Offline Demo</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/training/apprenticeship">3 &amp; 6 Months Apprenticeship</Link>
            </Button>
          </>
        }
        stats={[
          { icon: Award, value: '6 Programs', label: 'Bootcamp, Industrial & Job-Ready' },
          { icon: Clock, value: 'Flexible', label: 'Weekday & Weekend Schedules' },
          { icon: Code, value: 'Live Labs', label: 'Daily Hands-on Practice' },
          { icon: MapPin, value: 'Lucknow', label: 'Gomti Nagar Offline Center' },
        ]}
      />

      {/* Programs Grid */}
      <section className="section-padding bg-progix-light">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trainingPrograms.map(program => (
              <Card key={program.slug} hover className="p-6 h-full flex flex-col">
                <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute bottom-3 left-3 flex gap-1.5">
                    <Badge variant="primary" size="sm">{program.mode}</Badge>
                    <Badge variant="outline" size="sm">{program.duration}</Badge>
                  </div>
                </div>

                <h3 className="text-card-title font-semibold text-progix-navy mb-2">{program.title}</h3>
                <p className="text-body-sm text-progix-muted mb-4 flex-1">{program.shortDescription}</p>

                <div className="flex items-center gap-4 text-sm text-progix-muted mb-4">
                  <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {program.duration}</span>
                  <span className="flex items-center gap-1.5"><Monitor className="w-4 h-4" /> {program.mode}</span>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {program.technologies.slice(0, 3).map((tech, index) => (
                    <Badge key={index} variant="outline" size="sm">{tech}</Badge>
                  ))}
                  {program.technologies.length > 3 && (
                    <Badge variant="outline" size="sm">+{program.technologies.length - 3} more</Badge>
                  )}
                </div>

                <Button variant="outline" asChild className="mt-auto w-full">
                  <Link to={`/training/programs/${program.slug}`}>Learn More <ChevronRight className="w-4 h-4" /></Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-progix-navy text-white">
        <div className="container-custom text-center">
          <h2 className="text-section font-semibold mb-4">Need Help Choosing?</h2>
          <p className="text-progix-muted/80 max-w-2xl mx-auto mb-8">
            Our counsellors can help you select the right program based on your background, goals, and schedule.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="secondary" size="lg" asChild>
              <Link to="/training/book-demo">Book Free Counselling</Link>
            </Button>
            <Button variant="primary" size="lg" asChild>
              <Link to="/training/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
