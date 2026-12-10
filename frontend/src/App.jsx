import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import SplashScreen from './components/common/SplashScreen';
import SeoHead from './components/common/SeoHead';
import { CmsProvider } from './context/CmsContext';
const Home = lazy(() => import('./pages/Home'));

const About = lazy(() => import('./pages/About'));
const Courses = lazy(() => import('./pages/Courses'));
const CourseDetails = lazy(() => import('./pages/CourseDetails'));
const TrainingPrograms = lazy(() => import('./pages/TrainingPrograms'));
const Training = lazy(() => import('./pages/Training'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetails = lazy(() => import('./pages/ServiceDetails'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const Contact = lazy(() => import('./pages/Contact'));
const BookDemo = lazy(() => import('./pages/BookDemo'));
const Blogs = lazy(() => import('./pages/Blogs'));
const Admin = lazy(() => import('./pages/Admin'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteLoader() {
  return (
    <div className="min-h-[55vh] flex items-center justify-center">
      <div className="w-7 h-7 rounded-full border-2 border-slate-200 border-t-[#1D4ED8] animate-spin" />
    </div>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <CmsProvider>
      <BrowserRouter>
        <SeoHead />
        <SplashScreen />
        <ScrollToTop />
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            {/* Dedicated Separate Admin Routes (Lazy-loaded only for Admins) */}
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/*" element={<Admin />} />
            <Route path="/admin-login" element={<Admin />} />

            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="training" element={<Training />} />
              <Route path="services" element={<Services />} />
              <Route path="services/:slug" element={<ServiceDetails />} />
              <Route path="blogs" element={<Blogs />} />
              <Route path="blogs/:slug" element={<Blogs />} />
              <Route path="training/about" element={<About />} />
              <Route path="training/courses" element={<Courses />} />
              <Route path="training/courses/:slug" element={<CourseDetails />} />
              <Route path="training/programs" element={<TrainingPrograms />} />
              <Route path="training/programs/:slug" element={<TrainingPrograms />} />
              <Route path="training/apprenticeship" element={<Training />} />
              <Route path="training/internship" element={<Navigate to="/training" replace />} />
              <Route path="training/placement" element={<Navigate to="/training" replace />} />
              <Route path="training/projects" element={<Projects />} />
              <Route path="training/projects/:id" element={<ProjectDetails />} />
              <Route path="training/gallery" element={<Navigate to="/" replace />} />
              <Route path="training/contact" element={<Contact />} />
              <Route path="training/book-demo" element={<BookDemo />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </CmsProvider>
  );
}
