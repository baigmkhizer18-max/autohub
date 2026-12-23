import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import Button from '../components/common/Button';

export default function NotFoundPage() {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 text-center">
      <SEOHead title="Page Not Found" />
      <p className="font-heading text-6xl font-extrabold text-[#1E3A5F] dark:text-blue-400">
        404
      </p>
      <h1 className="mt-3 font-heading text-2xl sm:text-3xl font-bold">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-neutral-600 dark:text-neutral-400">
        The page or vehicle listing you are looking for does not exist or has been moved.
      </p>
      <div className="mt-6 flex gap-3">
        <Link to="/"><Button>Go Home</Button></Link>
        <Link to="/browse"><Button variant="outline">Browse Cars</Button></Link>
      </div>
    </div>
  );
}
