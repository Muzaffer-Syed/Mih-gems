import SEO from "../components/SEO";
import Hero from "../components/Hero";
import FeaturedCollection from "../components/FeaturedCollection";
import WhyMoissanite from "../components/WhyMoissanite";
import TrustSection from "../components/TrustSection";
import ContactCTA from "../components/ContactCTA";

export default function Home() {
  return (
    <>
      <SEO
        title="Premium Moissanite Gemstones"
        description="MIH Gems offers premium moissanite gemstones with exceptional brilliance. Explore our curated collection and inquire via WhatsApp."
        path="/"
      />
      <Hero />
      <FeaturedCollection />
      <WhyMoissanite />
      <TrustSection />
      <ContactCTA />
    </>
  );
}
