import { Link } from "react-router-dom";
import { getGeneralWhatsAppUrl } from "../utils/whatsapp";

export default function Hero() {
  const whatsappUrl = getGeneralWhatsAppUrl(
    "Hello MIH Gems, I would like to explore your moissanite collection."
  );

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&h=1080&fit=crop&q=80')",
        }}
      />
      <div className="absolute inset-0 hero-overlay" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-gold/40 rounded-full animate-float" />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-gold-light/60 rounded-full animate-float delay-200" />
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-gold/30 rounded-full animate-float delay-400" />
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-white/20 rounded-full animate-float delay-300" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <p className="animate-fade-up text-gold tracking-[0.4em] uppercase text-xs sm:text-sm font-medium mb-6">
          Premium Moissanite Gemstones
        </p>

        <h1 className="animate-fade-up delay-100 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-[0.15em] gold-gradient-text mb-4">
          MIH GEMS
        </h1>

        <p className="animate-fade-up delay-200 font-serif text-xl sm:text-2xl md:text-3xl text-white/70 italic max-w-2xl mx-auto mb-4">
          Where Brilliance Meets Ethical Luxury
        </p>

        <p className="animate-fade-up delay-300 text-white/50 text-sm sm:text-base max-w-xl mx-auto mb-10 leading-relaxed">
          Discover exceptional moissanite gemstones with fire that rivals the finest diamonds —
          crafted for those who demand beauty, value, and conscience.
        </p>

        <div className="animate-fade-up delay-400 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/collection"
            className="w-full sm:w-auto px-10 py-4 bg-gold text-charcoal text-sm tracking-[0.2em] uppercase font-semibold hover:bg-gold-light transition-all duration-300 gold-glow"
          >
            View Collection
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-10 py-4 border border-gold/50 text-gold text-sm tracking-[0.2em] uppercase font-medium hover:bg-gold/10 transition-all duration-300"
          >
            Inquire Now
          </a>
        </div>

        <div className="animate-fade-up delay-500 mt-16 flex items-center justify-center gap-8 text-white/30 text-xs tracking-widest uppercase">
          <span>Ethically Sourced</span>
          <span className="w-px h-4 bg-gold/30" />
          <span>Certified Quality</span>
          <span className="w-px h-4 bg-gold/30 hidden sm:block" />
          <span className="hidden sm:inline">Personalized Service</span>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gold/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
