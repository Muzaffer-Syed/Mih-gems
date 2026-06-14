import { Link } from "react-router-dom";
import GemCard from "./GemCard";
import ScrollReveal from "./ScrollReveal";
import { featuredGemstones } from "../data/gemstones";

export default function FeaturedCollection() {
  return (
    <section className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-gold tracking-[0.3em] uppercase text-xs font-medium mb-4">
            Curated Selection
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl tracking-wide text-white mb-6">
            Featured Collection
          </h2>
          <div className="section-divider w-24 mx-auto mb-6" />
          <p className="font-serif text-white/50 text-lg max-w-2xl mx-auto">
            Explore our handpicked moissanite cuts, each selected for exceptional brilliance
            and craftsmanship potential.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {featuredGemstones.map((gem, index) => (
            <ScrollReveal key={gem.id} delay={index * 100}>
              <GemCard gemstone={gem} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center mt-14" delay={200}>
          <Link
            to="/collection"
            className="inline-flex items-center gap-3 px-8 py-4 border border-gold/40 text-gold text-sm tracking-[0.2em] uppercase hover:bg-gold/10 transition-all duration-300"
          >
            View Full Collection
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
