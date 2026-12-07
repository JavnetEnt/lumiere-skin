// lib/products.ts
import { Product } from "@/context/CartContext";

export interface ApothecaryProduct extends Product {
  skinConcerns: string[];
  keyIngredients: string[];
  howToUse: string;
}

export const APOTHECARY_PRODUCTS: ApothecaryProduct[] = [
  {
    id: "prod-niacinamide",
    name: "Rosehip & 10% Niacinamide Glow Serum",
    category: "Serums",
    volume: "30ml",
    price: 18500,
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    description:
      "Fades stubborn dark spots, refines pores, and brightens dull skin without irritation.",
    skinConcerns: ["Hyperpigmentation", "Dullness", "Oily / Pores"],
    keyIngredients: ["10% Niacinamide", "Cold-Pressed Rosehip Oil", "Tranexamic Acid"],
    howToUse: "Apply 2–3 drops onto damp skin morning and evening before moisturizer.",
  },
  {
    id: "prod-cleanser",
    name: "Velvet Milk & Oat Barrier Cleanser",
    category: "Cleansers",
    volume: "150ml",
    price: 14000,
    tag: "Sensitive Safe",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    description:
      "pH-balanced cream cleanser that melts sunscreen and impurities while keeping skin soft.",
    skinConcerns: ["Sensitive / Barrier", "Dryness"],
    keyIngredients: ["Colloidal Oatmeal", "Panthenol (Vit B5)", "Damask Rosewater"],
    howToUse: "Massage onto damp skin for 60 seconds, then rinse with lukewarm water.",
  },
  {
    id: "prod-ceramide",
    name: "Pink Ceramide + Peptide Cloud Cream",
    category: "Moisturizers",
    volume: "50ml",
    price: 22000,
    tag: "Dermatologist Pick",
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=800&q=80",
    description:
      "5 essential ceramides and squalane to lock in 24-hour hydration and repair compromised barriers.",
    skinConcerns: ["Sensitive / Barrier", "Dryness", "Anti-Aging"],
    keyIngredients: ["5-Ceramide Complex", "Copper Peptides", "Olive Squalane"],
    howToUse: "Smooth a pea-sized amount over face and neck as the final evening step.",
  },
  {
    id: "prod-spf",
    name: "Invisible Dew SPF 50+ PA++++",
    category: "Sunscreen",
    volume: "50ml",
    price: 16500,
    tag: "Zero White Cast",
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80",
    description:
      "Weightless daily UV shield formulated specifically for melanin-rich skin with a satin finish.",
    skinConcerns: ["Hyperpigmentation", "Sensitive / Barrier", "Anti-Aging"],
    keyIngredients: ["Next-Gen UV Filters", "Centella Asiatica", "Vitamin E"],
    howToUse: "Apply two finger-lengths every morning 15 minutes before sun exposure.",
  },
  {
    id: "prod-vitc",
    name: "15% Ethyl Ascorbic + Ferulic Radiance Drops",
    category: "Serums",
    volume: "30ml",
    price: 24500,
    tag: "Morning Glow",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80",
    description:
      "Non-stinging Vitamin C derivative engineered to boost collagen and target post-acne marks.",
    skinConcerns: ["Hyperpigmentation", "Dullness", "Anti-Aging"],
    keyIngredients: ["15% Ethyl Ascorbic Acid", "Ferulic Acid", "Glutathione"],
    howToUse: "Press 3 drops into clean skin every morning underneath Invisible Dew SPF 50+.",
  },
  {
    id: "prod-toner",
    name: "Mandelic + PHA Gentle Resurfacing Essence",
    category: "Exfoliants",
    volume: "120ml",
    price: 17000,
    tag: "Melanin Safe",
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80",
    description:
      "Large-molecule alpha and polyhydroxy acids that unclog pores and smooth texture without rebound pigment.",
    skinConcerns: ["Acne & Texture", "Hyperpigmentation", "Oily / Pores"],
    keyIngredients: ["5% Mandelic Acid", "3% Gluconolactone (PHA)", "Allantoin"],
    howToUse: "Swipe across dry skin with a cotton pad 2–3 nights per week.",
  },
  {
    id: "prod-eye",
    name: "Rose Quartz Caffeine & Peptide Eye Gel",
    category: "Eye Care",
    volume: "15ml",
    price: 15500,
    tag: "De-Puffing",
    image:
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
    description:
      "Cooling hydrogel treatment that brightens dark under-eye circles and softens fine lines.",
    skinConcerns: ["Anti-Aging", "Dullness"],
    keyIngredients: ["2% Caffeine", "Acetyl Tetrapeptide-5", "Hyaluronic Acid"],
    howToUse: "Tap gently around the orbital bone using your ring finger morning and night.",
  },
  {
    id: "prod-kit",
    name: "The 4-Step Barrier & Glow Discovery Set",
    category: "Bundles",
    volume: "4-Piece Set",
    price: 64000,
    tag: "Save ₦7,000",
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
    description:
      "Complete daily regimen combining our Oat Cleanser, Niacinamide Serum, Ceramide Cream, and SPF 50+.",
    skinConcerns: ["Hyperpigmentation", "Sensitive / Barrier", "Dullness", "Dryness"],
    keyIngredients: ["Full 4-Step Regimen", "Dermatologist Curated"],
    howToUse: "Cleanse → Treat with Niacinamide → Seal with Ceramide Cream → Protect with SPF.",
  },
];