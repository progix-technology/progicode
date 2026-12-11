import { useParams, Link } from 'react-router-dom';
import { useMemo } from 'react';
import { Clock, Award, Users, BookOpen, Code, Briefcase, ChevronRight, CheckCircle, Star, Calendar } from 'lucide-react';
import { Button, Badge, Card, Accordion, PageBanner } from '../components/common';
import { CourseEnquiryForm } from '../components/forms/FormComponents';
import { useCms } from '../context/CmsContext';

export default function CourseDetails() {
  const { slug } = useParams();
  const { courses, batches: allBatches, siteSettings } = useCms();
  const course = useMemo(() => courses.find((c) => c.slug === slug), [courses, slug]);
  const batches = useMemo(
    () => allBatches.filter((b) => b.courseSlug === slug && b.status !== 'Completed'),
    [allBatches, slug]
  );
  const testimonials = useMemo(
    () =>
      (siteSettings?.testimonials || []).filter((t) =>
        t.course?.toLowerCase().includes((course?.title || '').toLowerCase().split(' ')[0])
      ),
    [siteSettings, course]
  );
  const relatedCourses = useMemo(
    () => courses.filter((c) => c.slug !== slug).slice(0, 3),
    [courses, slug]
  );

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-progix-light">
        <div className="text-center p-8">
          <h1 className="text-3xl font-bold text-progix-navy mb-4">Course Not Found</h1>
          <p className="text-progix-muted mb-8">The course you're looking for doesn't exist.</p>
          <Button variant="primary" asChild>
            <Link to="/training/courses">Browse All Courses</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Course Hero */}
      <PageBanner
        eyebrow={`${course.mode} • ${course.level}`}
        title={`${course.title} in Lucknow`}
        description={course.description}
        breadcrumb={[
          { label: 'Courses', href: '/training/courses' },
          { label: course.title },
        ]}
        image={course.thumbnail}
        imageAlt={`${course.title} classroom course`}
        mobileImageFirst
        actions={
          <>
            <Button variant="primary" asChild>
              <a href="#enquiry">Enquire Now</a>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/training/book-demo">Book Free Offline Demo</Link>
            </Button>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 px-2">
              <Clock className="w-4 h-4 text-progix-purple" />
              {course.duration}
            </span>
          </>
        }
      />

      <div className="container-custom py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-12">
            {/* Overview */}
            <section>
              <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-progix-purple" />
                Course Overview
              </h2>
              <div className="prose prose-progix max-w-none text-progix-body">
                <p className="mb-4">{course.description}</p>
                <h3 className="text-xl font-semibold text-progix-navy mb-3">What You'll Learn</h3>
                <ul className="list-disc list-inside space-y-2 mb-6">
                  {(course.skills || []).map((skill, index) => (
                    <li key={index}>{skill}</li>
                  ))}
                </ul>
                <h3 className="text-xl font-semibold text-progix-navy mb-3">Career Opportunities</h3>
                <ul className="list-disc list-inside space-y-2">
                  {(course.careerPaths || []).map((path, index) => (
                    <li key={index}>{path}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Duration & Mode */}
            <section className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-progix-navy mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-progix-purple" />
                  Duration & Schedule
                </h3>
                <dl className="space-y-3">
                  <div className="flex justify-between">
                    <dt className="text-progix-muted">Course Duration</dt>
                    <dd className="font-medium text-progix-navy">{course.duration}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-progix-muted">Training Mode</dt>
                    <dd className="font-medium text-progix-navy">{course.mode}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-progix-muted">Batch Size</dt>
                    <dd className="font-medium text-progix-navy">15-20 students</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-progix-muted">Class Frequency</dt>
                    <dd className="font-medium text-progix-navy">3-4 days per week</dd>
                  </div>
                </dl>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-progix-navy mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-progix-purple" />
                  Eligibility & Prerequisites
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-progix-body">
                    <CheckCircle className="w-5 h-5 text-progix-purple flex-shrink-0 mt-0.5" />
                    Basic computer literacy
                  </li>
                  <li className="flex items-start gap-2 text-progix-body">
                    <CheckCircle className="w-5 h-5 text-progix-purple flex-shrink-0 mt-0.5" />
                    {course.level === 'Beginner' ? 'No prior programming experience required' : 'Basic programming knowledge recommended'}
                  </li>
                  <li className="flex items-start gap-2 text-progix-body">
                    <CheckCircle className="w-5 h-5 text-progix-purple flex-shrink-0 mt-0.5" />
                    10+2 or equivalent (any stream)
                  </li>
                  <li className="flex items-start gap-2 text-progix-body">
                    <CheckCircle className="w-5 h-5 text-progix-purple flex-shrink-0 mt-0.5" />
                    Laptop recommended for practice
                  </li>
                </ul>
              </Card>
            </section>

            {/* Skills */}
            <section>
              <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                <Code className="w-6 h-6 text-progix-purple" />
                Skills You Will Master
              </h2>
              <div className="flex flex-wrap gap-2">
                {(course.skills || []).map((skill, index) => (
                  <Badge key={index} variant="primary">{skill}</Badge>
                ))}
              </div>
            </section>

            {/* Syllabus */}
            <section>
              <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-progix-purple" />
                Complete Syllabus
              </h2>
              <div className="space-y-4">
                {(course.syllabus || []).map((module, index) => (
                  <Card key={index} className="p-5">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <span className="text-sm font-medium text-progix-purple mr-2">{module.module}</span>
                        <h3 className="font-semibold text-progix-navy">{module.title}</h3>
                      </div>
                      <Badge variant="outline" size="sm">{(module.topics || []).length} Topics</Badge>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                      {(module.topics || []).map((topic, tIndex) => (
                        <li key={tIndex} className="flex items-center gap-2 text-progix-body">
                          <CheckCircle className="w-4 h-4 text-progix-purple flex-shrink-0" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>
            </section>

            {/* Technologies */}
            <section>
              <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                <Code className="w-6 h-6 text-progix-purple" />
                Technologies & Tools Covered
              </h2>
              <div className="flex flex-wrap gap-2">
                {(course.skills || []).map((skill, index) => (
                  <Badge key={index} variant="outline" size="md">{skill}</Badge>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section>
              <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                <Briefcase className="w-6 h-6 text-progix-purple" />
                Practical Projects
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(course.projects || []).map((project, index) => (
                  <Card key={index} hover className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-progix-purple/10 rounded-xl flex items-center justify-center">
                        <Briefcase className="w-5 h-5 text-progix-purple" />
                      </div>
                      <h3 className="font-semibold text-progix-navy">{project}</h3>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {/* Career Opportunities */}
            <section>
              <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                <Briefcase className="w-6 h-6 text-progix-purple" />
                Career Pathways
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(course.careerPaths || []).map((path, index) => (
                  <Card key={index} hover className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-progix-blue/10 rounded-xl flex items-center justify-center">
                        <Briefcase className="w-5 h-5 text-progix-blue" />
                      </div>
                      <h3 className="font-semibold text-progix-navy">{path}</h3>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {/* Related Courses */}
            {relatedCourses.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-progix-purple" />
                  Related Courses
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {relatedCourses.map(related => (
                    <Card key={related.slug} hover className="p-4">
                      <Link to={`/training/courses/${related.slug}`} className="block">
                        <h3 className="font-semibold text-progix-navy mb-1">{related.title}</h3>
                        <p className="text-sm text-progix-muted">{related.duration} • {related.mode}</p>
                      </Link>
                    </Card>
                  ))}
                </div>
              </section>
            )}

            {/* FAQs */}
            {(course.faqs || []).length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-progix-navy mb-6 flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-progix-purple" />
                  Frequently Asked Questions
                </h2>
                <Accordion
                  items={course.faqs.map(faq => ({
                    title: faq.q,
                    content: <p className="text-progix-body">{faq.a}</p>,
                  }))}
                />
              </section>
            )}
          </div>

          {/* Sidebar - Enquiry Form & Batches */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Enquiry Card */}
              <Card id="enquiry" className="p-6 scroll-mt-28">
                <h3 className="text-lg font-semibold text-progix-navy mb-4">Request Course Details</h3>
                <p className="text-sm text-progix-muted mb-4">
                  Fill the form and our counselor will call you with complete details including fees, batch dates, and syllabus.
                </p>
                <CourseEnquiryForm initialCourse={course.title} />
              </Card>

              {/* Upcoming Batches */}
              {batches.length > 0 && (
                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-progix-navy mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-progix-purple" />
                    Upcoming Batches
                  </h3>
                  <div className="space-y-4">
                    {batches.map(batch => (
                      <div key={batch.id} className="p-4 bg-progix-light rounded-xl border border-progix-navy/10">
                        <h4 className="font-medium text-progix-navy mb-2">{batch.batchName}</h4>
                        <div className="space-y-1 text-sm text-progix-muted">
                          <div className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Starts {batch.startDate}</div>
                          <div className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {batch.timing}</div>
                          <div className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {batch.seatsAvailable} seats left</div>
                          <div className="flex items-center gap-1.5"><Badge variant="outline" size="sm">{batch.duration}</Badge></div>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button variant="secondary" size="sm" className="flex-1" asChild>
                            <Link to={`/training/courses/${slug}#enquiry`}>Enquire</Link>
                          </Button>
                          {batch.isDemoAvailable && (
                            <Button variant="primary" size="sm" className="flex-1" asChild>
                              <Link to="/training/book-demo">Demo</Link>
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" asChild className="mt-4 w-full">
                    <Link to="/training/courses#batches">View All Batches <ChevronRight className="w-4 h-4" /></Link>
                  </Button>
                </Card>
              )}

              {/* Testimonials */}
              {testimonials.length > 0 && (
                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-progix-navy mb-4 flex items-center gap-2">
                    <Star className="w-5 h-5 text-progix-purple" />
                    Student Reviews
                  </h3>
                  <div className="space-y-4">
                    {testimonials.slice(0, 2).map((testimonial, index) => (
                      <div key={index} className="border-l-2 border-progix-purple pl-4">
                        <div className="flex items-center gap-1 mb-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-4 h-4 ${i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-progix-navy/20'}`} />
                          ))}
                        </div>
                        <p className="text-sm text-progix-body mb-2">"{testimonial.text.slice(0, 120)}..."</p>
                        <p className="text-xs text-progix-muted">{testimonial.name} • {testimonial.course}</p>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" asChild className="mt-4 w-full">
                    <Link to="/#testimonials">Read All Reviews <ChevronRight className="w-4 h-4" /></Link>
                  </Button>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
