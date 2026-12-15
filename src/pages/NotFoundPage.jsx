import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="label-micro">Error 404</p>
      <h1 className="mt-4 font-serif text-5xl text-charcoal sm:text-6xl">
        Page not <span className="italic">found.</span>
      </h1>
      <p className="mt-4 max-w-md text-sm text-muted">
        The curation you are looking for has moved or no longer exists in the NOVAIRE archive.
      </p>
      <Link to="/" className="btn-pill mt-8">
        Return Home <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
