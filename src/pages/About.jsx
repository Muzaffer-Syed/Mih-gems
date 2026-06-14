import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { getGeneralWhatsAppUrl } from "../utils/whatsapp";

const values = [
  {
    title: "Quality First",
    description:
      "Every moissanite we offer meets rigorous quality standards — exceptional cut, clarity, and color consistency.",
  },
  {
    title: "Transparent Pricing",
    description:
      "No hidden costs or surprise fees. We provide clear per-carat pricing so you can make informed decisions.",
  },
  {
    title: "Personal Service",
    description:
      "We believe luxury is personal. Every client receives dedicated attention through our inquiry-based approach.",
  },
  {
    title: "Expert Guidance",
    description:
      "From cut selection to carat sizing, our team helps you find the perfect moissanite for your vision.",
  },
];

export default function About() {
  const whatsappUrl = getGeneralWhatsAppUrl(
    "Hello MIH Gems, I would like to learn more about your company and moissanite offerings."
  );

  return (
    <>
      <SEO
        title="About Us"
        description="Learn about MIH Gems — specialists in premium moissanite gemstones. Ethical luxury, expert guidance, and personalized service."
        path="/about"
      />

      <section className="pt-32 pb-16 bg-charcoal relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=1200&h=800&fit=crop&q=80')",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold tracking-[0.3em] uppercase text-xs font-medium mb-4">
            Our Story
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wide text-white mb-6">
            About MIH Gems
          </h1>
          <div className="section-divider w-24 mx-auto mb-6" />
          <p className="font-serif text-white/50 text-lg max-w-3xl mx-auto">
            Dedicated to bringing the world&apos;s finest moissanite gemstones to discerning
            clients who value brilliance, ethics, and exceptional service.
          </p>
        </div>
      </section>

      <section className="py-20 bg-charcoal-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-3xl tracking-wide text-white mb-6">
                Moissanite Specialists
              </h2>
              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>
                  MIH Gems was founded with a singular vision: to make exceptional moissanite
                  gemstones accessible to those who appreciate fine jewelry without compromise.
                </p>
                <p>
                  We specialize exclusively in moissanite — not because it&apos;s an alternative,
                  but because we believe it represents the future of fine gemstones. With superior
                  fire, ethical origins, and remarkable durability, moissanite offers everything
                  discerning buyers seek.
                </p>
                <p>
                  Our inquiry-based approach ensures every client receives personalized attention.
                  Whether you&apos;re a jeweler sourcing stones or an individual seeking the perfect
                  gem, we&apos;re here to guide you every step of the way.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] rounded-sm overflow-hidden gold-glow">
                <img
                  src="https://images.unsplash.com/photo-1611591437281-460bf8912146?w=600&h=750&fit=crop&q=80"
                  alt="Premium moissanite gemstone"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 luxury-card p-6 rounded-sm max-w-xs hidden sm:block">
                <p className="font-display text-2xl gold-gradient-text mb-1">Since 2020</p>
                <p className="text-white/40 text-xs tracking-wider uppercase">
                  Serving clients across India
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl tracking-wide text-white mb-6">
              Our Values
            </h2>
            <div className="section-divider w-24 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value) => (
              <div key={value.title} className="luxury-card p-8 rounded-sm">
                <h3 className="font-display text-xl text-gold tracking-wide mb-3">
                  {value.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-charcoal-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl tracking-wide text-white mb-6">
            Let&apos;s Create Something Beautiful
          </h2>
          <p className="font-serif text-white/50 text-lg mb-8">
            Ready to explore our moissanite collection or have questions? We&apos;d love to hear
            from you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4 bg-gold text-charcoal text-sm tracking-[0.2em] uppercase font-semibold hover:bg-gold-light transition-all duration-300"
            >
              Get in Touch
            </a>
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
