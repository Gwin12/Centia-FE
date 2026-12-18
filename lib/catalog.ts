export const WHATSAPP_NUMBER = "2349163840147";
export const WHATSAPP_DISPLAY = "0916 384 0147";

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface ProductSwatch {
  name: string;
  hex: string;
}

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  category: "Tailoring" | "Dresses" | "Outerwear" | "Knitwear" | "Sets";
  price: string;
  badge?: string;
  image: string;
  swatches: ProductSwatch[];
}

export const READY_TO_SHIP_PRODUCTS: ProductItem[] = [
  {
    id: "sculpted-ivory-blazer",
    name: "The Aurelia Double-Breasted Virgin Wool Blazer in Ivory",
    subtitle: "Tailored peak lapel silhouette with horn buttons",
    category: "Tailoring",
    price: "₦185,000",
    badge: "Bestseller",
    image: "/images/products/ivory-blazer.jpg",
    swatches: [
      { name: "Ivory Cream", hex: "#EFECE4" },
      { name: "Warm Sand", hex: "#D4C6B4" },
      { name: "Obsidian", hex: "#1B1B1B" },
    ],
  },
  {
    id: "champagne-silk-midi",
    name: "The Celeste Bias-Cut Mulberry Silk Satin Midi Dress",
    subtitle: "Fluid cowl drape in luminous pearl champagne",
    category: "Dresses",
    price: "₦160,000",
    badge: "New Season",
    image: "/images/products/champagne-silk-dress.jpg",
    swatches: [
      { name: "Champagne Pearl", hex: "#E5DACB" },
      { name: "Midnight Noir", hex: "#19191B" },
      { name: "Soft Alabaster", hex: "#F5F3EE" },
    ],
  },
  {
    id: "obsidian-gabardine-trench",
    name: "The Atelier Structured Wool-Gabardine Trench Coat",
    subtitle: "Architectural double-breasted storm-flap tailoring",
    category: "Outerwear",
    price: "₦245,000",
    badge: "Limited Drop",
    image: "/images/products/obsidian-trench.jpg",
    swatches: [
      { name: "Obsidian Black", hex: "#161616" },
      { name: "Camel Stone", hex: "#C2AC92" },
    ],
  },
  {
    id: "oat-cashmere-knit",
    name: "The Solis Heavyweight Ribbed Cashmere Mock-Neck Knit",
    subtitle: "Pure combed cashmere in relaxed sculptural volume",
    category: "Knitwear",
    price: "₦135,000",
    badge: "Ready to Ship",
    image: "/images/products/oat-cashmere-knit.jpg",
    swatches: [
      { name: "Oatmeal Melange", hex: "#CFC5B6" },
      { name: "Chalk Cream", hex: "#F3EFE8" },
      { name: "Charcoal", hex: "#3A3A3A" },
    ],
  },
  {
    id: "chalk-linen-set",
    name: "The Verve Pleated Linen-Wool Waistcoat & Wide Trouser Set",
    subtitle: "Two-piece modern tailoring cut for effortless drape",
    category: "Sets",
    price: "₦195,000",
    badge: "Editorial Pick",
    image: "/images/products/chalk-tailored-set.jpg",
    swatches: [
      { name: "Chalk Ivory", hex: "#F4F1EA" },
      { name: "Taupe Linen", hex: "#BDB2A4" },
      { name: "Espresso", hex: "#382F2B" },
    ],
  },
];

export interface CategoryCardItem {
  id: string;
  label: string;
  title: string;
  pieceCount: string;
  image: string;
  whatsappPrompt: string;
}

export const CATEGORY_CARDS: CategoryCardItem[] = [
  {
    id: "tailoring",
    label: "Category 01",
    title: "Tailoring & Suits",
    pieceCount: "24 Pieces",
    image: "/images/categories/cat-tailoring.jpg",
    whatsappPrompt:
      "Hello CENTIA Collection! I would like to explore your Tailoring & Suits category.",
  },
  {
    id: "dresses",
    label: "Category 02",
    title: "Silk & Evening Dresses",
    pieceCount: "18 Pieces",
    image: "/images/categories/cat-dresses.jpg",
    whatsappPrompt:
      "Hello CENTIA Collection! I would like to see your Silk & Evening Dresses collection.",
  },
  {
    id: "outerwear",
    label: "Category 03",
    title: "Signature Outerwear",
    pieceCount: "14 Pieces",
    image: "/images/categories/cat-outerwear.jpg",
    whatsappPrompt:
      "Hello CENTIA Collection! I am interested in your Signature Outerwear coats and trenches.",
  },
  {
    id: "knitwear",
    label: "Category 04",
    title: "Modern Knitwear",
    pieceCount: "16 Pieces",
    image: "/images/categories/cat-knitwear.jpg",
    whatsappPrompt:
      "Hello CENTIA Collection! I would love to view your Modern Knitwear selection.",
  },
  {
    id: "essentials",
    label: "Category 05",
    title: "Ready-to-Wear Sets",
    pieceCount: "20 Pieces",
    image: "/images/editorial/hero-video-poster.jpg",
    whatsappPrompt:
      "Hello CENTIA Collection! I would like to shop your Ready-to-Wear Sets.",
  },
];

export const USP_ITEMS = [
  {
    id: "premium",
    title: "Premium or nothing.",
    description:
      "Every garment is cut from heavyweight natural silks, virgin wool, and combed cottons with atelier-grade finishing built to last.",
  },
  {
    id: "tailored",
    title: "Tailored to your fit.",
    description:
      "Complimentary sizing guidance and custom length adjustments coordinated directly with our personal styling concierge.",
  },
  {
    id: "pricing",
    title: "Fair pricing. Always.",
    description:
      "Uncompromised luxury craftsmanship with no middleman markups. Timeless wardrobe staples thoughtfully priced for everyday elegance.",
  },
  {
    id: "delivery",
    title: "Express delivery.",
    description:
      "Same-day Lagos dispatch, fast nationwide delivery, and tracked international shipping — wrapped in signature Centia packaging.",
  },
];
