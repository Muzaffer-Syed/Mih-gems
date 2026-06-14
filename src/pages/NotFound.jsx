import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you are looking for could not be found. Return to MIH Gems homepage."
        path="/404"
      />

      <section className="min-h-[80vh] flex items-center justify-center bg-charcoal px-4 pt-20">
        <div className="text-center max-w-lg">
          <p className="font-display text-8xl gold-gradient-text mb-4">404</p>
          <h1 className="font-display text-2xl sm:text-3xl tracking-wide text-white mb-4">
            Page Not Found
          </h1>
          <p className="font-serif text-white/50 text-lg mb-10">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              className="w-full sm:w-auto px-10 py-4 bg-gold text-charcoal text-sm tracking-[0.2em] uppercase font-semibold hover:bg-gold-light transition-all duration-300"
            >
              Back to Home
            </Link>
            <Link
              to="/collection"
              className="w-full sm:w-auto px-10 py-4 border border-gold/50 text-gold text-sm tracking-[0.2em] uppercase font-medium hover:bg-gold/10 transition-all duration-300"
            >
              View Collection
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
