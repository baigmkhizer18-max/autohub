import { Link } from 'react-router-dom';
import { ArrowLeft, Car } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
      <span className="w-16 h-16 rounded-2xl bg-[#E6E0D5] text-[#202020] flex items-center justify-center">
        <Car className="w-8 h-8" />
      </span>
      <h1 className="font-heading font-extrabold text-5xl text-[#202020]">404</h1>
      <p className="text-base text-[#5E5950] max-w-md">
        The page you are looking for could not be found. Let’s get you back to the showroom.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632]"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>
    </div>
  );
}
