import { useState } from "react";
import SEO from "../components/SEO";
import { gemstones } from "../data/gemstones";
import {
  INSTAGRAM_URL,
  getGeneralWhatsAppUrl,
  getInquiryWhatsAppUrl,
} from "../utils/whatsapp";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    gemstone: "",
    message: "",
  });

  const whatsappUrl = getGeneralWhatsAppUrl(
    "Hello MIH Gems, I would like to get in touch regarding your moissanite gemstones."
  );

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = getInquiryWhatsAppUrl(form);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact MIH Gems for moissanite inquiries. Reach us via WhatsApp, Instagram, or submit an inquiry form."
        path="/contact"
      />

      <section className="pt-32 pb-16 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold tracking-[0.3em] uppercase text-xs font-medium mb-4">
            Get in Touch
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wide text-white mb-6">
            Contact Us
          </h1>
          <div className="section-divider w-24 mx-auto mb-6" />
          <p className="font-serif text-white/50 text-lg max-w-2xl mx-auto">
            We respond to all inquiries personally. Choose your preferred way to connect.
          </p>
        </div>
      </section>

      <section className="pb-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="luxury-card p-8 rounded-sm text-center group hover:border-[#25D366]/50 transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#25D366]/10 flex items-center justify-center group-hover:bg-[#25D366]/20 transition-colors">
                <svg className="w-8 h-8 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <h3 className="font-display text-lg text-white tracking-wide mb-2 group-hover:text-gold transition-colors">
                WhatsApp
              </h3>
              <p className="text-white/40 text-sm mb-4">Fastest way to reach us</p>
              <p className="text-gold text-sm tracking-wider">+91 78928 56900</p>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="luxury-card p-8 rounded-sm text-center group hover:border-gold/50 transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                <svg className="w-8 h-8 text-gold" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </div>
              <h3 className="font-display text-lg text-white tracking-wide mb-2 group-hover:text-gold transition-colors">
                Instagram
              </h3>
              <p className="text-white/40 text-sm mb-4">Follow our latest creations</p>
              <p className="text-gold text-sm tracking-wider">@mih_gems_</p>
            </a>

            <div className="luxury-card p-8 rounded-sm text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-display text-lg text-white tracking-wide mb-2">
                Response Time
              </h3>
              <p className="text-white/40 text-sm mb-4">We aim to respond within</p>
              <p className="text-gold text-sm tracking-wider">2–4 Hours</p>
            </div>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-display text-2xl sm:text-3xl tracking-wide text-white mb-4">
                Inquiry Form
              </h2>
              <p className="text-white/40 text-sm">
                Fill out the form below and we&apos;ll connect with you on WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="luxury-card p-8 sm:p-10 rounded-sm space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs tracking-widest uppercase text-gold/70 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-gold/20 px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-white/20"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs tracking-widest uppercase text-gold/70 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-gold/20 px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-white/20"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-xs tracking-widest uppercase text-gold/70 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-gold/20 px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-white/20"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label htmlFor="gemstone" className="block text-xs tracking-widest uppercase text-gold/70 mb-2">
                    Interested Gemstone
                  </label>
                  <select
                    id="gemstone"
                    name="gemstone"
                    value={form.gemstone}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-gold/20 px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors"
                  >
                    <option value="">Select a gemstone</option>
                    {gemstones.map((gem) => (
                      <option key={gem.id} value={gem.name}>
                        {gem.name}
                      </option>
                    ))}
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs tracking-widest uppercase text-gold/70 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full bg-charcoal border border-gold/20 px-4 py-3 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-white/20 resize-none"
                  placeholder="Tell us about your requirements — size, cut, setting, etc."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gold text-charcoal text-sm tracking-[0.2em] uppercase font-semibold hover:bg-gold-light transition-all duration-300 flex items-center justify-center gap-3"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Send Inquiry via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
