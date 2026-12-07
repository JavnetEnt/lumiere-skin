// app/pricing/page.tsx
import React from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { CheckCircle2, Sparkles } from "lucide-react";

const MEMBERSHIP_TIERS = [
  {
    name: "Essential Dew",
    price: "₦38,000",
    period: "/ month",
    description: "Ideal for monthly maintenance, hydration, and clean pores.",
    featured: false,
    perks: [
      "1 Signature Rose HydraFacial monthly",
      "Complimentary 3D digital skin scan",
      "10% off all Lumière Apothecary products",
      "Priority weekend appointment booking",
    ],
  },
  {
    name: "Radiance Club",
    price: "₦75,000",
    period: "/ month",
    description: "Our most popular corrective plan for dark spots and glass-skin glow.",
    featured: true,
    perks: [
      "2 Clinical Facials or Peels every month",
      "Unlimited Pink LED Barrier Therapy add-ons",
      "15% off all Lumière Apothecary products",
      "Quarterly dermatologist progress review",
      "1 complimentary guest pass every 6 months",
    ],
  },
  {
    name: "Bridal & Total Renewal",
    price: "₦195,000",
    period: "/ 3-month bundle",
    description: "Intensive pre-event transformation for face, neck, and body.",
    featured: false,
    perks: [
      "4 Corrective Facials + 2 Microneedling sessions",
      "1 Velvet Rose Full-Body Brightening polish",
      "Full 4-step home skincare kit included",
      "Dedicated WhatsApp aesthetician concierge",
    ],
  },
];

const SINGLE_TREATMENT_RATES = [
  { name: "3D Digital Skin Consultation & Routine Mapping", duration: "30 mins", price: "₦15,000" },
  { name: "Signature Rose HydraFacial", duration: "60 mins", price: "₦45,000" },
  { name: "Silk Dermaplaning & Enzyme Glow", duration: "45 mins", price: "₦35,000" },
  { name: "Pink LED Light & Barrier Repair Facial", duration: "50 mins", price: "₦38,000" },
  { name: "Luminous Melanin-Safe Chemical Peel", duration: "45 mins", price: "₦55,000" },
  { name: "Collagen Renewal Microneedling", duration: "75 mins", price: "₦85,000" },
  { name: "Velvet Rose Full-Body Brightening", duration: "90 mins", price: "₦70,000" },
];

export default function PricingPage() {
  return (
    <div>
      <PageHeader
        title="Treatment Pricing & Memberships"
        breadcrumb="Pricing"
        subtitle="Transparent single-session rates and monthly glow memberships with zero hidden fees."
      />

      {/* 3-Column Membership Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D75]">
              Glow Memberships
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2D2426] mt-2">
              Consistent Care, Better Value
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {MEMBERSHIP_TIERS.map((tier, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-8 flex flex-col justify-between transition ${
                  tier.featured
                    ? "bg-[#FFF5F7] border-2 border-[#E85D75] shadow-xl shadow-[#E85D75]/10 relative"
                    : "bg-white border border-[#FADADD]"
                }`}
              >
                {tier.featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#E85D75] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-bold text-[#2D2426]">{tier.name}</h3>
                  <p className="text-xs text-[#6E5D61] mt-1.5 leading-relaxed">
                    {tier.description}
                  </p>

                  <div className="my-6 pb-6 border-b border-[#FADADD]">
                    <span className="text-3xl sm:text-4xl font-bold text-[#B83B5E]">
                      {tier.price}
                    </span>
                    <span className="text-xs text-[#6E5D61] ml-1">{tier.period}</span>
                  </div>

                  <ul className="space-y-3.5">
                    {tier.perks.map((perk, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2.5 text-sm text-[#2D2426]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#E85D75] shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-8">
                  <Link
                    href="/contact"
                    className={`block text-center w-full py-3.5 rounded-full text-sm font-semibold transition ${
                      tier.featured
                        ? "bg-[#E85D75] hover:bg-[#B83B5E] text-white"
                        : "bg-[#FFF5F7] hover:bg-[#E85D75] text-[#E85D75] hover:text-white border border-[#FADADD]"
                    }`}
                  >
                    Join {tier.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Single-Session Menu Table */}
      <section className="py-20 bg-[#FFF5F7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D75]">
              Pay-Per-Visit Menu
            </span>
            <h2 className="text-3xl font-bold text-[#2D2426] mt-2">
              Single Treatment Rates
            </h2>
          </div>

          <div className="bg-white rounded-3xl border border-[#FADADD] overflow-hidden shadow-xs">
            <div className="divide-y divide-[#FADADD]">
              {SINGLE_TREATMENT_RATES.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#FFF5F7]/40 transition"
                >
                  <div>
                    <h3 className="text-base font-bold text-[#2D2426]">{item.name}</h3>
                    <p className="text-xs text-[#6E5D61] mt-0.5">
                      Session Length: {item.duration}
                    </p>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <span className="text-lg font-bold text-[#B83B5E]">{item.price}</span>
                    <Link
                      href="/contact"
                      className="px-4 py-1.5 rounded-full bg-[#FFF5F7] text-[#E85D75] hover:bg-[#E85D75] hover:text-white border border-[#FADADD] text-xs font-semibold transition"
                    >
                      Book
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}