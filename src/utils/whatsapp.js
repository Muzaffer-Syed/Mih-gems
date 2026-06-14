export const WHATSAPP_NUMBER = "917892856900";
export const INSTAGRAM_URL = "https://www.instagram.com/mih_gems_";

export function formatPrice(price) {
  return new Intl.NumberFormat("en-IN").format(price);
}

export function getGemstoneWhatsAppUrl(name, pricePerCarat) {
  const message = `Hello MIH Gems, I am interested in the ${name} priced at ₹${formatPrice(pricePerCarat)} per carat. Please share more details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getInquiryWhatsAppUrl({ name, email, phone, gemstone, message }) {
  const text = [
    "Hello MIH Gems,",
    "",
    "I would like to make an inquiry:",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    gemstone ? `Interested in: ${gemstone}` : "",
    message ? `Message: ${message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return getGeneralWhatsAppUrl(text);
}
