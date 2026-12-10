import { Link } from 'react-router-dom';
import { Home, BookOpen } from 'lucide-react';
import { Button } from '../components/common';

export default function NotFoundPage() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-progix-light px-4">
      <div className="text-center max-w-lg">
        <p className="text-7xl font-semibold text-progix-purple mb-4">404</p>
        <h1 className="text-3xl font-bold text-progix-navy mb-3">Page Not Found</h1>
        <p className="text-progix-muted mb-8">
          The page you are looking for might have been moved, renamed, or does not exist.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" asChild>
            <Link to="/">
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/training/courses">
              <BookOpen className="w-4 h-4" />
              Explore Courses
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
