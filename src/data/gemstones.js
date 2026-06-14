export const gemstones = [
  {
    id: 1,
    name: "Round Brilliant Moissanite",
    pricePerCarat: 4500,
    description:
      "Classic round brilliant cut with maximum fire and scintillation. Ideal for engagement rings and solitaire settings.",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop&q=80",
    featured: true,
  },
  {
    id: 2,
    name: "Princess Cut Moissanite",
    pricePerCarat: 5200,
    description:
      "Modern square cut with sharp facets and exceptional brilliance. A contemporary choice for statement jewelry.",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop&q=80",
    featured: true,
  },
  {
    id: 3,
    name: "Cushion Cut Moissanite",
    pricePerCarat: 4800,
    description:
      "Soft rounded corners with vintage charm. Combines old-world elegance with moissanite's dazzling sparkle.",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bf8912146?w=600&h=600&fit=crop&q=80",
    featured: true,
  },
  {
    id: 4,
    name: "Oval Moissanite",
    pricePerCarat: 4600,
    description:
      "Elongated silhouette that creates an illusion of greater size. Perfect for elegant, finger-lengthening designs.",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop&q=80",
    featured: true,
  },
  {
    id: 5,
    name: "Emerald Cut Moissanite",
    pricePerCarat: 5500,
    description:
      "Step-cut facets with hall-of-mirror effect. Sophisticated and understated luxury for the discerning buyer.",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c08?w=600&h=600&fit=crop&q=80",
    featured: false,
  },
  {
    id: 6,
    name: "Pear Shape Moissanite",
    pricePerCarat: 4900,
    description:
      "Teardrop elegance blending round and marquise cuts. A unique choice for pendants and drop earrings.",
    image:
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop&q=80",
    featured: false,
  },
  {
    id: 7,
    name: "Marquise Moissanite",
    pricePerCarat: 5100,
    description:
      "Boat-shaped cut maximizing carat weight appearance. Bold and regal, favored in royal-inspired designs.",
    image:
      "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=600&h=600&fit=crop&q=80",
    featured: false,
  },
  {
    id: 8,
    name: "Radiant Cut Moissanite",
    pricePerCarat: 5300,
    description:
      "Brilliant and step-cut fusion delivering intense sparkle. Versatile for both classic and modern settings.",
    image:
      "https://images.unsplash.com/photo-1516632664305-eda5db6a782c?w=600&h=600&fit=crop&q=80",
    featured: false,
  },
];

export const featuredGemstones = gemstones.filter((gem) => gem.featured);
