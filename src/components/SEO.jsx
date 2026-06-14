import { Helmet } from "react-helmet-async";

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: "MIH Gems",
  description:
    "Premium moissanite gemstone specialists offering inquiry-based sales with exceptional brilliance and ethical luxury.",
  url: "https://mihgems.com",
  telephone: "+917892856900",
  sameAs: ["https://www.instagram.com/mih_gems_"],
  priceRange: "₹₹",
  areaServed: "IN",
  knowsAbout: ["Moissanite", "Gemstones", "Fine Jewelry"],
};

export default function SEO({ title, description, path = "" }) {
  const siteTitle = "MIH Gems | Premium Moissanite Gemstones";
  const fullTitle = title ? `${title} | MIH Gems` : siteTitle;
  const defaultDescription =
    "Discover premium moissanite gemstones at MIH Gems. Exceptional brilliance, ethical luxury, and personalized inquiry-based service.";
  const metaDescription = description || defaultDescription;
  const url = `https://mihgems.com${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="MIH Gems" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <link rel="canonical" href={url} />
      <script type="application/ld+json">{JSON.stringify(businessSchema)}</script>
    </Helmet>
  );
}
