import ScrollReveal from "./ScrollReveal";

const stats = [
  { value: "500+", label: "Happy Clients" },
  { value: "8+", label: "Premium Cuts" },
  { value: "100%", label: "Quality Assured" },
  { value: "24/7", label: "WhatsApp Support" },
];

const testimonials = [
  {
    quote:
      "The brilliance of my moissanite ring exceeded all expectations. MIH Gems provided exceptional guidance throughout.",
    author: "Priya S.",
    location: "Mumbai",
  },
  {
    quote:
      "Outstanding quality and transparent pricing. The WhatsApp inquiry process was seamless and professional.",
    author: "Rahul M.",
    location: "Delhi",
  },
  {
    quote:
      "I chose moissanite for my engagement ring and couldn't be happier. MIH Gems made the entire experience luxurious.",
    author: "Ananya K.",
    location: "Bangalore",
  },
];

export default function TrustSection() {
  return (
    <section className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-gold tracking-[0.3em] uppercase text-xs font-medium mb-4">
            Trusted Excellence
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl tracking-wide text-white mb-6">
            Why Clients Trust MIH Gems
          </h2>
          <div className="section-divider w-24 mx-auto" />
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 80} className="text-center">
              <p className="font-display text-3xl sm:text-4xl gold-gradient-text mb-2">
                {stat.value}
              </p>
              <p className="text-white/40 text-xs tracking-[0.2em] uppercase">{stat.label}</p>
            </ScrollReveal>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <ScrollReveal key={item.author} delay={index * 120}>
              <blockquote className="luxury-card p-8 rounded-sm relative h-full">
                <span className="absolute top-4 left-6 text-5xl text-gold/20 font-serif leading-none">
                  &ldquo;
                </span>
                <p className="font-serif text-white/70 text-lg italic leading-relaxed mt-6 mb-6">
                  {item.quote}
                </p>
                <footer>
                  <cite className="not-italic">
                    <span className="text-gold text-sm tracking-wider">{item.author}</span>
                    <span className="text-white/30 text-sm ml-2">· {item.location}</span>
                  </cite>
                </footer>
              </blockquote>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
