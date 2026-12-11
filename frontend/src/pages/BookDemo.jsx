import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Phone, CheckCircle, GraduationCap, Users, Laptop, Award } from 'lucide-react';
import { Badge, Card, Button, PageBanner } from '../components/common';
import { DemoBookingForm } from '../components/forms/FormComponents';
import { useCms } from '../context/CmsContext';
import trainingBannerImg from '../assets/banners/training_page_banner_image.webp';

const demoHighlights = [
  { icon: Laptop, title: 'Live Coding Walkthrough', desc: 'Experience our hands-on teaching style with a real coding session.' },
  { icon: Users, title: 'Meet Industry Trainers', desc: 'Interact directly with senior developers who teach and mentor batches.' },
  { icon: GraduationCap, title: 'Career Roadmap Session', desc: 'Get personalized guidance on which course fits your goals best.' },
  { icon: Award, title: 'Lab & Infrastructure Tour', desc: 'Inspect our Gomti Nagar training center, labs, and student projects.' },
];

export default function BookDemoPage() {
  const { batches } = useCms();
  const upcomingDemos = batches.filter((b) => b.isDemoAvailable !== false).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <PageBanner
        eyebrow="Free Demo & Career Counselling • Offline Basis Only"
        title="Book Your Free Offline Demo Class in Lucknow"
        description="Free demo classes and career counselling are provided strictly on an offline basis at our Gomti Nagar, Lucknow training center. Meet our trainers in person and experience a live coding session."
        breadcrumb={[{ label: 'Book Free Offline Demo' }]}
        illustration={trainingBannerImg}
        mobileImageFirst
        stats={[
          { icon: MapPin, value: 'Offline Only', label: 'Gomti Nagar, Lucknow Center' },
          { icon: Clock, value: '10 AM – 6 PM', label: 'Mon – Sat Flexible Slots' },
          { icon: Laptop, value: 'Live Demo', label: 'Hands-on Coding Walkthrough' },
          { icon: Users, value: '1-on-1', label: 'Personal Career Counselling' },
        ]}
      />

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-12 items-start">
            {/* Booking Form */}
            <div className="lg:col-span-3">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-progix-navy mb-2">Reserve Your Free Offline Slot</h2>
                <p className="text-progix-muted">
                  Fill out your details below and our academic counsellor will confirm your offline classroom demo timing via phone/WhatsApp.
                </p>
                <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900 flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Note:</strong> Free demo classes &amp; counselling are available <strong>only on an offline basis</strong> at our training center (D-71, Lower Ground Floor, Vibhuti Khand, Gomti Nagar, Lucknow).
                  </span>
                </div>
              </div>
              <DemoBookingForm className="p-6 lg:p-8" />
            </div>

            {/* Sidebar Info */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6 bg-progix-light/70">
                <h3 className="text-lg font-bold text-progix-navy mb-4">What to Expect in the Demo</h3>
                <div className="space-y-4">
                  {demoHighlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-progix-purple/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-progix-purple" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-progix-navy text-sm">{item.title}</h4>
                        <p className="text-xs text-progix-muted mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-bold text-progix-navy mb-4">Upcoming Demo Batches</h3>
                <div className="space-y-3">
                  {upcomingDemos.map(batch => (
                    <div key={batch.id} className="p-3.5 rounded-xl bg-progix-light border border-progix-navy/10">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-semibold text-sm text-progix-navy">{batch.courseTitle}</span>
                        <Badge variant="primary" size="sm">Free Offline</Badge>
                      </div>
                      <p className="text-xs text-progix-muted flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-progix-purple" />
                        Demo Date: {batch.demoDate}
                      </p>
                      <p className="text-xs text-progix-muted flex items-center gap-1.5 mt-1">
                        <Clock className="w-3.5 h-3.5 text-progix-purple" />
                        {batch.timing}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6 bg-progix-navy text-white border-none">
                <h3 className="text-lg font-bold text-white mb-3">Training Center Location</h3>
                <div className="space-y-3 text-sm text-gray-300">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                    D-71, Lower Ground Floor, Vibhuti Khand, Gomti Nagar, Lucknow, UP 226010
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-sky-400 flex-shrink-0" />
                    <a href="tel:+918953208952" className="hover:text-white transition-colors">+91 89532 08952</a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                    Mon - Sat: 10:00 AM - 6:00 PM
                  </p>
                </div>
                <div className="mt-5">
                  <Button variant="secondary" size="sm" fullWidth className="bg-white/10 text-white hover:bg-white/20" asChild>
                    <Link to="/training/courses">Browse All Courses</Link>
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
