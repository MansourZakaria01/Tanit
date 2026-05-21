import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-brand-red mb-4">404</h1>
        <h2 className="text-3xl font-bold text-brand-text mb-4">Page Not Found</h2>
        <p className="text-brand-muted mb-8">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="bg-brand-red text-white hover:bg-brand-darkred rounded-lg px-6 py-3 font-semibold transition inline-block"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
