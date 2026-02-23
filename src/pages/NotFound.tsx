import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-bg-dark-2 text-white font-space flex items-center justify-center px-6">
      <div className="max-w-xl text-center">
        <p className="text-primary-blue tracking-[0.25em] text-xs uppercase mb-4">404</p>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-5">Page Not Found</h1>
        <p className="text-slate-300 mb-8">
          The page you requested does not exist or has moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-full bg-primary-blue hover:bg-blue-700 px-6 py-3 text-sm font-semibold tracking-wide transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
