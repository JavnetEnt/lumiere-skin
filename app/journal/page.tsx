// app/journal/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import {
  Calendar,
  User,
  Clock,
  Search,
  Sparkles,
  ShoppingBag,
  Tag,
  CheckCircle2,
} from "lucide-react";
import { useCart, Product } from "@/context/CartContext";

const RECOMMENDED_PRODUCT: Product = {
  id: "prod-niacinamide",
  name: "Rosehip & 10% Niacinamide Glow Serum",
  category: "Serums",
  volume: "30ml",
  price: 18500,
  tag: "Featured in Article",
  image:
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
  description:
    "Fades stubborn dark spots, refines pores, and strengthens your moisture barrier.",
};

const RECENT_POSTS = [
  {
    title: "Why Over-Exfoliating Triggers Dark Spots on Melanin-Rich Skin",
    date: "Dec 2, 2026",
    category: "Barrier Health",
  },
  {
    title: "Morning vs. Night: How to Layer Niacinamide, Peptides & SPF",
    date: "Nov 24, 2026",
    category: "Daily Routines",
  },
  {
    title: "Pre-Wedding Skincare Timeline: 90 Days to Glass-Skin Radiance",
    date: "Nov 15, 2026",
    category: "Bridal Glow",
  },
];

export default function SkincareJournalPage() {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCommentSubmitted(true);
    setTimeout(() => setCommentSubmitted(false), 4000);
  };

  return (
    <div>
      <PageHeader
        title="The Lumière Skincare Journal"
        breadcrumb="Journal"
        subtitle="Evidence-based dermatology insights, ingredient breakdowns, and barrier-friendly routine guides."
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Main Article Column (blog-details.html left 8 cols) */}
            <article className="lg:col-span-8 space-y-8">
              <div className="rounded-3xl overflow-hidden border border-[#FADADD] aspect-[16/9]">
                <img
                  src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=1200&q=80"
                  alt="Skincare serums and rosewater bottles on clean white surface"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Article Meta */}
              <div className="flex flex-wrap items-center gap-5 text-xs text-[#6E5D61] border-b border-[#FADADD] pb-5">
                <span className="px-3 py-1 rounded-full bg-[#FFF5F7] text-[#E85D75] font-semibold">
                  Barrier Science
                </span>
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#E85D75]" />
                  Dr. Amara Okafor
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#E85D75]" />
                  December 5, 2026
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#E85D75]" />5 min read
                </span>
              </div>

              {/* Article Body */}
              <div className="space-y-5 text-[#2D2426] leading-relaxed">
                <h2 className="text-2xl sm:text-4xl font-bold leading-tight">
                  How to Fade Hyperpigmentation Safely Without Damaging Your Skin Barrier
                </h2>

                <p className="text-base text-[#6E5D61]">
                  When dealing with post-acne dark marks or uneven tone, the most common
                  mistake we see in our Lekki clinic is stacking high-percentage acids and
                  harsh scrubs every night. On melanin-rich skin, inflammation is the primary
                  trigger for excess pigment production—meaning irritation makes dark spots
                  darker.
                </p>

                {/* Highlight Quote Block */}
                <blockquote className="p-6 rounded-2xl bg-[#FFF5F7] border-l-4 border-[#E85D75] space-y-2">
                  <p className="text-base font-medium text-[#2D2426] italic">
                    &ldquo;Healthy, well-hydrated skin cells turn over evenly on their own.
                    Pair gentle pigment inhibitors like niacinamide and mandelic acid with
                    daily broad-spectrum SPF 50+ for lasting clarity.&rdquo;
                  </p>
                  <footer className="text-xs font-bold text-[#E85D75]">
                    — Dr. Amara Okafor, Lead Cosmetic Dermatologist
                  </footer>
                </blockquote>

                <h3 className="text-xl font-bold pt-2">
                  The 3-Step Barrier-First Brightening Rule
                </h3>

                <ul className="space-y-3 text-sm sm:text-base text-[#6E5D61]">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#E85D75] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#2D2426]">1. Calm Inflammation First:</strong>{" "}
                      Use a pH-balanced oat or milk cleanser that leaves skin bouncy rather
                      than tight.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#E85D75] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#2D2426]">
                        2. Target Pigment Gently:
                      </strong>{" "}
                      10% Niacinamide and Rosehip extract block pigment transfer while
                      reinforcing ceramide synthesis.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#E85D75] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#2D2426]">3. Lock In UV Protection:</strong>{" "}
                      Even 15 minutes of unprotected sun exposure reactivates melanocytes
                      and undoes weeks of serum progress.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Tags */}
              <div className="pt-6 border-t border-[#FADADD] flex flex-wrap items-center gap-2">
                <Tag className="w-4 h-4 text-[#E85D75] mr-1" />
                {["Hyperpigmentation", "Niacinamide", "Melanin-Safe", "Skin Barrier"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1 rounded-full bg-[#FFF5F7] text-xs font-medium text-[#6E5D61] border border-[#FADADD]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              {/* Leave a Question / Comment Form */}
              <div className="p-7 rounded-3xl bg-[#FFF5F7]/60 border border-[#FADADD] space-y-4">
                <h3 className="text-lg font-bold text-[#2D2426]">
                  Ask Our Dermatologist a Question
                </h3>
                {commentSubmitted ? (
                  <p className="text-sm font-medium text-[#E85D75]">
                    Thank you! Your skincare question has been submitted for our next
                    journal Q&A.
                  </p>
                ) : (
                  <form onSubmit={handleCommentSubmit} className="space-y-3.5">
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#FADADD] text-xs focus:outline-none focus:border-[#E85D75]"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email Address"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#FADADD] text-xs focus:outline-none focus:border-[#E85D75]"
                      />
                    </div>
                    <textarea
                      rows={3}
                      required
                      placeholder="Write your skincare question or comment..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#FADADD] text-xs focus:outline-none focus:border-[#E85D75]"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] text-white text-xs font-semibold transition cursor-pointer"
                    >
                      Post Question
                    </button>
                  </form>
                )}
              </div>
            </article>

            {/* Right Sidebar (blog-details.html right 4 cols) */}
            <aside className="lg:col-span-4 space-y-8">
              {/* Search Box */}
              <div className="p-6 rounded-3xl bg-[#FFF5F7] border border-[#FADADD]">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#2D2426] mb-3">
                  Search Journal
                </h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search ingredients, acne, peels..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-4 pr-10 py-3 rounded-xl bg-white border border-[#FADADD] text-xs focus:outline-none focus:border-[#E85D75]"
                  />
                  <Search className="w-4 h-4 text-[#E85D75] absolute right-3.5 top-3" />
                </div>
              </div>

              {/* Featured Product Card (Synced with Paystack Cart) */}
              <div className="p-6 rounded-3xl bg-white border border-[#FADADD] shadow-sm space-y-4">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E85D75]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Featured Formula
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square bg-[#FFF5F7]">
                  <img
                    src={RECOMMENDED_PRODUCT.image}
                    alt={RECOMMENDED_PRODUCT.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#2D2426]">
                    {RECOMMENDED_PRODUCT.name}
                  </h4>
                  <p className="text-xs text-[#6E5D61] mt-1 leading-relaxed">
                    {RECOMMENDED_PRODUCT.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-lg font-bold text-[#B83B5E]">
                    ₦{RECOMMENDED_PRODUCT.price.toLocaleString()}
                  </span>
                  <button
                    onClick={() => addToCart(RECOMMENDED_PRODUCT)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] text-white text-xs font-semibold transition cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Add to Bag
                  </button>
                </div>
              </div>

              {/* Recent Articles */}
              <div className="p-6 rounded-3xl bg-[#FFF5F7]/60 border border-[#FADADD] space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#2D2426]">
                  More Skin Guides
                </h3>
                <div className="space-y-4">
                  {RECENT_POSTS.map((post, idx) => (
                    <div
                      key={idx}
                      className="pb-4 border-b border-[#FADADD] last:border-none last:pb-0"
                    >
                      <span className="text-[11px] font-semibold text-[#E85D75]">
                        {post.category} • {post.date}
                      </span>
                      <Link
                        href="/journal"
                        className="block text-sm font-bold text-[#2D2426] hover:text-[#E85D75] transition mt-1 leading-snug"
                      >
                        {post.title}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}