// app/shop/page.tsx
"use client";

import React, { useState, useMemo } from "react";
import PageHeader from "@/components/PageHeader";
import { APOTHECARY_PRODUCTS, ApothecaryProduct } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import {
  Search,
  Plus,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
  X,
  SlidersHorizontal,
  ShieldCheck,
  Truck,
} from "lucide-react";

const CATEGORIES = [
  "All",
  "Serums",
  "Cleansers",
  "Moisturizers",
  "Sunscreen",
  "Exfoliants",
  "Eye Care",
  "Bundles",
];

const CONCERNS = [
  "All Concerns",
  "Hyperpigmentation",
  "Sensitive / Barrier",
  "Acne & Texture",
  "Dryness",
  "Dullness",
  "Anti-Aging",
];

export default function ShopPage() {
  const { addToCart, totalItems, openCart } = useCart();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedConcern, setSelectedConcern] = useState("All Concerns");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [quickViewProduct, setQuickViewProduct] = useState<ApothecaryProduct | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const list = APOTHECARY_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesConcern =
        selectedConcern === "All Concerns" ||
        product.skinConcerns.includes(selectedConcern);
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.keyIngredients.some((ing) => ing.toLowerCase().includes(q));

      return matchesCategory && matchesConcern && matchesSearch;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, selectedConcern, searchQuery, sortBy]);

  const handleAdd = (product: ApothecaryProduct) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div>
      <PageHeader
        title="Lumière Apothecary Shop"
        breadcrumb="Shop"
        subtitle="Clinical, fragrance-free formulas engineered by our Lagos dermatology team for melanin-rich and barrier-sensitive skin."
      />

      {/* Storefront Trust Strip */}
      <div className="bg-[#FFF5F7] border-b border-[#FADADD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs font-medium text-[#2D2426]">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#E85D75]" />
            Dermatologist Formulated & Fragrance-Free
          </span>
          <span className="inline-flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#E85D75]" />
            Same-Day Lagos Dispatch & Nationwide Delivery
          </span>
          <span className="inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#E85D75]" />
            Secure Paystack Checkout
          </span>
        </div>
      </div>

      {/* Main Catalog Section */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Top Search, Concern Filter & Sort Bar */}
          <div className="bg-[#FFF5F7]/60 p-5 rounded-3xl border border-[#FADADD] flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#E85D75] absolute left-4 top-3.5" />
              <input
                type="text"
                placeholder="Search formulas, niacinamide, ceramides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-[#FADADD] text-sm text-[#2D2426] placeholder:text-[#6E5D61]/60 focus:outline-none focus:border-[#E85D75]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Skin Concern Dropdown */}
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#E85D75]" />
                <select
                  value={selectedConcern}
                  onChange={(e) => setSelectedConcern(e.target.value)}
                  className="px-4 py-2.5 rounded-full bg-white border border-[#FADADD] text-xs font-semibold text-[#2D2426] focus:outline-none focus:border-[#E85D75]"
                >
                  {CONCERNS.map((concern) => (
                    <option key={concern} value={concern}>
                      {concern}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Select */}
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
                }
                className="px-4 py-2.5 rounded-full bg-white border border-[#FADADD] text-xs font-semibold text-[#2D2426] focus:outline-none focus:border-[#E85D75]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>

              {/* Floating Bag Shortcut */}
              <button
  onClick={openCart}
  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D2426] hover:bg-[#E85D75] text-white text-xs font-semibold transition cursor-pointer"
>
  <ShoppingBag className="w-3.5 h-3.5" />
  View Bag ({totalItems})
</button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === category
                    ? "bg-[#E85D75] text-white shadow-sm"
                    : "bg-[#FFF5F7] text-[#6E5D61] hover:text-[#2D2426] border border-[#FADADD]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="p-16 rounded-3xl bg-[#FFF5F7]/50 border border-[#FADADD] text-center space-y-3">
              <p className="text-lg font-bold text-[#2D2426]">
                No skincare formulas matched your filters
              </p>
              <p className="text-sm text-[#6E5D61]">
                Try clearing your search term or resetting the category filter.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedConcern("All Concerns");
                  setSearchQuery("");
                }}
                className="mt-2 px-6 py-2.5 rounded-full bg-[#E85D75] text-white text-xs font-semibold cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl overflow-hidden border border-[#FADADD] hover:border-[#E85D75] hover:shadow-lg hover:shadow-[#E85D75]/5 transition flex flex-col justify-between group"
                >
                  <div>
                    <div
                      onClick={() => setQuickViewProduct(product)}
                      className="relative aspect-square bg-[#FFF5F7] overflow-hidden cursor-pointer"
                    >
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
                      <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-white/90 text-[#2D2426] text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition">
                        Quick View
                      </span>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between text-xs text-[#6E5D61] mb-1.5">
                        <span className="font-medium text-[#E85D75]">
                          {product.category}
                        </span>
                        <span>{product.volume}</span>
                      </div>

                      <h2
                        onClick={() => setQuickViewProduct(product)}
                        className="text-base font-bold text-[#2D2426] leading-snug hover:text-[#E85D75] transition cursor-pointer"
                      >
                        {product.name}
                      </h2>

                      <p className="text-xs text-[#6E5D61] mt-2 leading-relaxed">
                        {product.description}
                      </p>

                      {/* Key Ingredient Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {product.keyIngredients.slice(0, 2).map((ing) => (
                          <span
                            key={ing}
                            className="px-2.5 py-0.5 rounded-full bg-[#FFF5F7] text-[#6E5D61] text-[10px] font-medium border border-[#FADADD]/70"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#FADADD]/60 flex items-center justify-between">
                    <span className="text-base font-bold text-[#B83B5E]">
                      ₦{product.price.toLocaleString()}
                    </span>

                    <button
                      onClick={() => handleAdd(product)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                        addedId === product.id
                          ? "bg-emerald-600 text-white"
                          : "bg-[#E85D75] hover:bg-[#B83B5E] text-white"
                      }`}
                    >
                      {addedId === product.id ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Add to Bag
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Product Quick-View Modal */}
      {quickViewProduct && (
        <div
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden border border-[#FADADD] shadow-2xl grid md:grid-cols-2 relative"
          >
            <button
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 border border-[#FADADD] flex items-center justify-center text-[#2D2426] hover:text-[#E85D75] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-[#FFF5F7] aspect-square md:aspect-auto">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FFF5F7] text-[#E85D75] text-xs font-bold">
                  {quickViewProduct.category} • {quickViewProduct.volume}
                </span>
                <h3 className="text-xl font-bold text-[#2D2426]">
                  {quickViewProduct.name}
                </h3>
                <p className="text-lg font-bold text-[#B83B5E]">
                  ₦{quickViewProduct.price.toLocaleString()}
                </p>
                <p className="text-xs text-[#6E5D61] leading-relaxed">
                  {quickViewProduct.description}
                </p>

                <div className="pt-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#2D2426] mb-1.5">
                    Key Active Ingredients
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {quickViewProduct.keyIngredients.map((ing) => (
                      <span
                        key={ing}
                        className="px-2.5 py-1 rounded-full bg-[#FFF5F7] text-[#2D2426] text-[11px] font-medium border border-[#FADADD]"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#2D2426] mb-1">
                    How to Apply
                  </p>
                  <p className="text-xs text-[#6E5D61] leading-relaxed">
                    {quickViewProduct.howToUse}
                  </p>
                </div>
              </div>

             <button
  onClick={() => {
    addToCart(quickViewProduct);
    setQuickViewProduct(null);
    openCart();
  }}
  className="w-full py-3.5 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] text-white font-semibold text-xs transition flex items-center justify-center gap-2 cursor-pointer"
>
  <ShoppingBag className="w-4 h-4" />
  Add to Bag & Checkout
</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}