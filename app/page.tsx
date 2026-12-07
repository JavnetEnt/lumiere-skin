// app/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  Microscope,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Star,
  Plus,
} from "lucide-react";
import { useCart, Product } from "@/context/CartContext";

interface Treatment {
  id: string;
  title: string;
  category: "Facials" | "Advanced" | "Body & Glow";
  duration: string;
  price: string;
  description: string;
}

const TREATMENTS: Treatment[] = [
  {
    id: "hydraglow",
    title: "Signature Rose HydraFacial",
    category: "Facials",
    duration: "60 mins",
    price: "₦45,000",
    description:
      "Deep pore extraction, botanical rosewater infusion, and hyaluronic acid hydration for instant glass-skin radiance.",
  },
  {
    id: "peel",
    title: "Luminous Chemical Peel",
    category: "Advanced",
    duration: "45 mins",
    price: "₦55,000",
    description:
      "Gentle resurfacing blend tailored for melanin-rich and sensitive skin to fade hyperpigmentation and uneven texture.",
  },
  {
    id: "microneedling",
    title: "Collagen Renewal Microneedling",
    category: "Advanced",
    duration: "75 mins",
    price: "₦85,000",
    description:
      "Precision micro-channel therapy paired with peptide serums to smooth acne scars and restore skin elasticity.",
  },
  {
    id: "led-therapy",
    title: "Pink LED Light & Barrier Facial",
    category: "Facials",
    duration: "50 mins",
    price: "₦38,000",
    description:
      "Calms redness, repairs compromised skin barriers, and boosts cellular renewal with medical-grade LED phototherapy.",
  },
  {
    id: "dermaplaning",
    title: "Silk Dermaplaning & Enzyme Glow",
    category: "Facials",
    duration: "45 mins",
    price: "₦35,000",
    description:
      "Exfoliates dull surface cells and peach fuzz for effortless makeup application and deeper serum absorption.",
  },
  {
    id: "body-polish",
    title: "Velvet Rose Body Brightening",
    category: "Body & Glow",
    duration: "90 mins",
    price: "₦70,000",
    description:
      "Full-body lactic acid and crushed rose-petal polish designed to even skin tone and leave skin supple.",
  },
];

const PRODUCTS: Product[] = [
  {
    id: "prod-niacinamide",
    name: "Rosehip & 10% Niacinamide Glow Serum",
    category: "Serums",
    volume: "30ml",
    price: 18500,
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    description:
      "Fades stubborn dark spots, refines pores, and brightens dull skin without irritation.",
  },
  {
    id: "prod-cleanser",
    name: "Velvet Milk & Oat Barrier Cleanser",
    category: "Cleansers",
    volume: "150ml",
    price: 14000,
    tag: "Sensitive Safe",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
    description:
      "pH-balanced cream cleanser that melts sunscreen and impurities while keeping skin soft.",
  },
  {
    id: "prod-ceramide",
    name: "Pink Ceramide + Peptide Cloud Cream",
    category: "Moisturizers",
    volume: "50ml",
    price: 22000,
    tag: "Dermatologist Pick",
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=600&q=80",
    description:
      "5 essential ceramides and squalane to lock in 24-hour hydration and repair compromised barriers.",
  },
  {
    id: "prod-spf",
    name: "Invisible Dew SPF 50+ PA++++",
    category: "Sunscreen",
    volume: "50ml",
    price: 16500,
    tag: "Zero White Cast",
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=600&q=80",
    description:
      "Weightless daily UV shield formulated specifically for melanin-rich skin with a satin finish.",
  },
];

const SPECIALISTS = [
  {
    name: "Dr. Amara Okafor",
    role: "Lead Cosmetic Dermatologist",
    bio: "10+ years specializing in hyperpigmentation, acne management, and barrier restoration.",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Zainab Bello",
    role: "Senior Medical Aesthetician",
    bio: "Certified laser and facial specialist focused on customized holistic skin protocols.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Chidinma Eze",
    role: "Clinical Skin Therapist",
    bio: "Expert in non-invasive collagen induction, chemical peels, and sensitive skin care.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
  },
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=600&q=80",
];

export default function SkincareHomePage() {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeProductCategory, setActiveProductCategory] = useState<string>("All");

  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    concern: "Hyperpigmentation & Dark Spots",
    treatment: "Signature Rose HydraFacial",
    date: "",
  });

  const filteredTreatments =
    activeCategory === "All"
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === activeCategory);

  const filteredProducts =
    activeProductCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeProductCategory);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingLoading(true);
    setBookingError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Could not submit booking.");
      }

      setBookingSubmitted(true);
      setTimeout(() => {
        setBookingSubmitted(false);
        setFormData({
          fullName: "",
          phone: "",
          concern: "Hyperpigmentation & Dark Spots",
          treatment: "Signature Rose HydraFacial",
          date: "",
        });
      }, 5000);
    } catch (err) {
      setBookingError(
        err instanceof Error ? err.message : "Network error. Please try again."
      );
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div>
      {/* 1. Full-Bleed Editorial Hero Banner */}
      <section className="relative bg-gradient-to-r from-[#FFF5F7] via-[#FCE8EC] to-[#F9D6DD] overflow-hidden border-b border-[#FADADD]">
        {/* Right Full-Bleed Treatment Image (Flush to Viewport Right Edge) */}
        <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <div className="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#FCE8EC] to-transparent z-10 pointer-events-none" />
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=80"
            alt="Aesthetician performing precision facial treatment"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 min-h-[540px] lg:min-h-[600px] items-center">
            {/* Left Typography & CTA */}
            <div className="lg:col-span-6 px-6 sm:px-10 lg:px-8 py-16 lg:py-24 space-y-5">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#E85D75]">
                Clinical Skincare & Glow Studio
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#2D2426] leading-[1.12]">
                Take the world&apos;s best quality{" "}
                <span className="text-[#E85D75]">Skin Treatment</span>
              </h1>

              <p className="text-sm sm:text-base text-[#6E5D61] max-w-lg leading-relaxed">
                Personalized dermatological facials, melanin-safe corrective peels, and
                barrier-first formulas crafted for radiant, healthy skin.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href="#book-now"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-md bg-[#E85D75] hover:bg-[#B83B5E] text-white text-xs font-bold uppercase tracking-widest transition shadow-sm"
                >
                  Book Consultation
                </a>
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-md bg-white hover:bg-[#FFF5F7] text-[#2D2426] border border-[#FADADD] text-xs font-bold uppercase tracking-widest transition"
                >
                  Shop Formulas
                </Link>
              </div>
            </div>

            {/* Mobile / Tablet Stacked Image */}
            <div className="lg:hidden relative h-[360px] sm:h-[440px] w-full">
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80"
                alt="Aesthetician performing precision facial treatment"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Choose Us / Trust Pillars */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D75]">
              Why Choose Lumière
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2D2426] mt-2">
              Clinical Precision Meets Soothing Care
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Microscope,
                title: "Advanced Skin Diagnostics",
                desc: "Every visit starts with a digital skin scan to examine hydration, pores, and pigment depth.",
              },
              {
                icon: ShieldCheck,
                title: "Melanin-Safe Protocols",
                desc: "Carefully calibrated peels and devices proven safe and effective across all skin tones.",
              },
              {
                icon: Sparkles,
                title: "Medical-Grade Formulations",
                desc: "Fragrance-free, barrier-loving actives paired with soothing botanical rose extracts.",
              },
              {
                icon: HeartHandshake,
                title: "Licensed Aestheticians",
                desc: "Treatments performed exclusively by certified dermatology nurses and skin therapists.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-white border border-[#FADADD] hover:border-[#E85D75] hover:shadow-lg hover:shadow-[#E85D75]/5 transition text-center"
              >
                <div className="w-14 h-14 rounded-full bg-[#FFF5F7] text-[#E85D75] flex items-center justify-center mx-auto mb-5">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#2D2426] mb-2">{item.title}</h3>
                <p className="text-sm text-[#6E5D61] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About / Clinic Story Split Section */}
      <section className="py-20 bg-[#FFF5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden border border-[#FADADD] shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80"
                  alt="Aesthetician performing gentle facial treatment"
                  className="w-full h-[440px] object-cover"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl border border-[#FADADD] shadow-md max-w-xs">
                <p className="text-3xl font-bold text-[#E85D75]">98%</p>
                <p className="text-xs text-[#6E5D61] mt-1">
                  Of clients report visible improvement in skin clarity and hydration within 3
                  sessions.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D75]">
                About Our Sanctuary
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2D2426] leading-tight">
                Where Modern Dermatology Feels Like a Calm Retreat
              </h2>
              <p className="text-base text-[#6E5D61] leading-relaxed">
                At Lumière Skin & Aesthetics, we believe achieving clear, luminous skin
                should never feel harsh or intimidating. We combine evidence-based aesthetic
                treatments with gentle, restorative rituals tailored to your skin’s unique
                biology.
              </p>

              <ul className="space-y-3 pt-2">
                {[
                  "Bespoke home-care routine included with every consultation",
                  "Zero-downtime facial options for busy schedules",
                  "Strict clinical hygiene and single-use sterile applicators",
                ].map((point, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-[#2D2426]">
                    <CheckCircle2 className="w-5 h-5 text-[#E85D75] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] text-white font-semibold text-sm transition"
                >
                  Discover Our Story
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Signature Treatments Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D75]">
                Clinic Menu
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2D2426] mt-2">
                Signature Skincare Treatments
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Facials", "Advanced", "Body & Glow"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#E85D75] text-white"
                      : "bg-[#FFF5F7] text-[#6E5D61] hover:text-[#2D2426] border border-[#FADADD]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredTreatments.map((treatment) => (
              <div
                key={treatment.id}
                className="p-7 rounded-2xl bg-white border border-[#FADADD] hover:border-[#E85D75] transition flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#FFF5F7] text-[#E85D75] text-xs font-semibold">
                      {treatment.category}
                    </span>
                    <span className="text-xs text-[#6E5D61] font-medium">
                      {treatment.duration}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#2D2426] group-hover:text-[#E85D75] transition">
                    {treatment.title}
                  </h3>
                  <p className="text-sm text-[#6E5D61] mt-2.5 leading-relaxed">
                    {treatment.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#FADADD]/60 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#6E5D61] block">
                      Starting at
                    </span>
                    <span className="text-lg font-bold text-[#B83B5E]">
                      {treatment.price}
                    </span>
                  </div>
                  <a
                    href="#book-now"
                    onClick={() =>
                      setFormData({ ...formData, treatment: treatment.title })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E85D75] hover:text-[#B83B5E]"
                  >
                    Book This
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. E-Commerce Skincare Product Catalog */}
      <section id="shop" className="py-20 bg-[#FFF5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D75]">
                Lumière Apothecary
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2D2426] mt-2">
                Clinical Skincare Formulas
              </h2>
              <p className="text-sm text-[#6E5D61] mt-1">
                Maintain your treatment glow at home with our barrier-safe daily essentials.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Serums", "Cleansers", "Moisturizers", "Sunscreen"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveProductCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                    activeProductCategory === cat
                      ? "bg-[#E85D75] text-white"
                      : "bg-white text-[#6E5D61] hover:text-[#2D2426] border border-[#FADADD]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#FADADD] hover:border-[#E85D75] transition flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-square bg-[#FFF5F7] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    {product.tag && (
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#E85D75] text-[11px] font-bold border border-[#FADADD]">
                        {product.tag}
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-[#6E5D61] mb-1.5">
                      <span>{product.category}</span>
                      <span>{product.volume}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#2D2426] leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#6E5D61] mt-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#FADADD]/60 flex items-center justify-between">
                  <span className="text-base font-bold text-[#B83B5E]">
                    ₦{product.price.toLocaleString()}
                  </span>
                  <button
                    onClick={() => addToCart(product)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] text-white text-xs font-semibold transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add to Bag
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Specialists Team Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D75]">
              Meet The Experts
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2D2426] mt-2">
              Our Skincare Specialists
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SPECIALISTS.map((person, idx) => (
              <div
                key={idx}
                className="bg-[#FFF5F7]/50 rounded-3xl overflow-hidden border border-[#FADADD] text-center p-6"
              >
                <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-4 border-white shadow-sm mb-5">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-[#2D2426]">{person.name}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E85D75] mt-1">
                  {person.role}
                </p>
                <p className="text-sm text-[#6E5D61] mt-3 leading-relaxed">{person.bio}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/specialists"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E85D75] hover:text-[#B83B5E]"
            >
              View Full Credentials & Clinic Hours
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Clinic & Treatment Gallery */}
      <section className="py-20 bg-[#FFF5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D75]">
              Inside Lumière
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2D2426] mt-2">
              Treatment Suites & Skincare Rituals
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {GALLERY_IMAGES.map((src, idx) => (
              <div
                key={idx}
                className="rounded-2xl overflow-hidden border border-[#FADADD] aspect-square group bg-white"
              >
                <img
                  src={src}
                  alt={`Skincare studio gallery ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}