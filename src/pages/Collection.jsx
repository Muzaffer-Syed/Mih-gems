import SEO from "../components/SEO";
import GemCard from "../components/GemCard";
import ScrollReveal from "../components/ScrollReveal";
import { gemstones } from "../data/gemstones";

export default function Collection() {
  return (
    <>
      <SEO
        title="Moissanite Collection"
        description="Browse MIH Gems' complete moissanite collection. Round, princess, cushion, oval, emerald, pear, marquise, and radiant cuts available."
        path="/collection"
      />

      <section className="pt-32 pb-16 bg-charcoal">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold tracking-[0.3em] uppercase text-xs font-medium mb-4">
            Our Collection
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wide text-white mb-6">
            Moissanite Gemstones
          </h1>
          <div className="section-divider w-24 mx-auto mb-6" />
          <p className="font-serif text-white/50 text-lg max-w-2xl mx-auto">
            Each gemstone is available for inquiry. Contact us via WhatsApp for pricing details,
            availability, and personalized recommendations.
          </p>
        </ScrollReveal>
      </section>

      <section className="pb-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {gemstones.map((gem, index) => (
              <ScrollReveal key={gem.id} delay={(index % 4) * 80}>
                <GemCard gemstone={gem} />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-16 text-center luxury-card rounded-sm p-8 max-w-2xl mx-auto" delay={200}>
            <p className="font-serif text-white/60 text-lg italic">
              All prices are per carat and may vary based on size, color grade, and clarity.
              Contact us for a personalized quote.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
