import ScrollReveal from "./ScrollReveal";

const reasons = [
  {
    icon: "✦",
    title: "Superior Brilliance",
    description:
      "Moissanite exhibits more fire and brilliance than diamonds, with a refractive index of 2.65 creating mesmerizing rainbow flashes.",
  },
  {
    icon: "◈",
    title: "Ethical & Sustainable",
    description:
      "Lab-created moissanite eliminates mining concerns. Choose luxury with a clear conscience and zero environmental impact.",
  },
  {
    icon: "◇",
    title: "Exceptional Value",
    description:
      "Achieve stunning diamond-like appearance at a fraction of the cost, without compromising on visual impact or durability.",
  },
  {
    icon: "❖",
    title: "Remarkable Durability",
    description:
      "Ranking 9.25 on the Mohs scale, moissanite is incredibly hard and scratch-resistant — perfect for everyday wear.",
  },
];

export default function WhyMoissanite() {
  return (
    <section className="py-24 bg-charcoal-light relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, #c9a962 0%, transparent 50%),
                              radial-gradient(circle at 80% 50%, #c9a962 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-gold tracking-[0.3em] uppercase text-xs font-medium mb-4">
            The Smart Choice
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl tracking-wide text-white mb-6">
            Why Choose Moissanite
          </h2>
          <div className="section-divider w-24 mx-auto mb-6" />
          <p className="font-serif text-white/50 text-lg max-w-2xl mx-auto">
            The gemstone of the future — combining unmatched beauty with ethical responsibility
            and lasting value.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <ScrollReveal key={reason.title} delay={index * 100}>
              <div className="luxury-card p-8 rounded-sm group h-full">
                <span className="text-3xl text-gold block mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                  {reason.icon}
                </span>
                <h3 className="font-display text-xl tracking-wide text-white mb-3 group-hover:text-gold transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{reason.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
