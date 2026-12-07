// app/about/page.tsx
import React from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import {
  Microscope,
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  CheckCircle2,
  Star,
  ArrowRight,
} from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Adeola Martins",
    treatment: "Signature Rose HydraFacial",
    quote:
      "My skin barrier was completely damaged from harsh products. After two sessions at Lumière, my texture is smooth and my natural glow is back.",
  },
  {
    name: "Ngozi Chukwuma",
    treatment: "Luminous Chemical Peel",
    quote:
      "Finding a clinic in Lagos that truly understands hyperpigmentation on melanin-rich skin was a game changer. Zero irritation and visible fading.",
  },
  {
    name: "Kemi Balogun",
    treatment: "Bridal Glow Package",
    quote:
      "Every appointment felt like a peaceful escape. Dr. Amara mapped out my exact routine and my skin looked airbrushed on my wedding day.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        title="About Lumière Skin & Aesthetics"
        breadcrumb="About Us"
        subtitle="Combining evidence-based dermatology with gentle, restorative rituals tailored for radiant, healthy skin."
      />

      {/* Split Clinic Story & Counters */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden border border-[#FADADD] shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80"
                  alt="Lumière skincare specialist performing facial treatment"
                  className="w-full h-[460px] object-cover"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#FFF5F7] p-6 rounded-2xl border border-[#FADADD] shadow-sm max-w-xs">
                <p className="text-3xl font-bold text-[#E85D75]">6+ Years</p>
                <p className="text-xs text-[#6E5D61] mt-1">
                  Of clinical excellence in corrective facials and barrier-first skincare.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D75]">
                Our Philosophy
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2D2426] leading-tight">
                A Calm, Clinical Sanctuary Built Around Your Skin Barrier
              </h2>
              <p className="text-base text-[#6E5D61] leading-relaxed">
                Founded in Lekki, Lagos, Lumière Skin & Aesthetics bridges the gap between
                medical dermatology and tranquil spa care. Rather than aggressive,
                one-size-fits-all peels, every protocol starts with digital skin imaging
                and personalized active concentrations.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#FFF5F7] border border-[#FADADD] text-center">
                  <p className="text-2xl font-bold text-[#E85D75]">2,400+</p>
                  <p className="text-xs text-[#6E5D61] mt-1">Happy Clients</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFF5F7] border border-[#FADADD] text-center">
                  <p className="text-2xl font-bold text-[#E85D75]">18+</p>
                  <p className="text-xs text-[#6E5D61] mt-1">Clinical Protocols</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFF5F7] border border-[#FADADD] text-center">
                  <p className="text-2xl font-bold text-[#E85D75]">98%</p>
                  <p className="text-xs text-[#6E5D61] mt-1">Satisfaction Rate</p>
                </div>
              </div>

              <ul className="space-y-3 pt-2">
                {[
                  "Melanin-safe lasers, peels, and LED phototherapy",
                  "100% sterile, single-use clinical applicators for every guest",
                  "Complimentary post-treatment home regimen roadmap",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-[#2D2426]">
                    <CheckCircle2 className="w-5 h-5 text-[#E85D75] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Pillar Trust Grid */}
      <section className="py-20 bg-[#FFF5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D75]">
              Our Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2D2426] mt-2">
              Why Clients Trust Lumière
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Microscope,
                title: "3D Skin Diagnostics",
                desc: "We analyze hydration levels, UV spots, and pore congestion before touching your skin.",
              },
              {
                icon: ShieldCheck,
                title: "Barrier-First Science",
                desc: "Every facial strengthens your lipid barrier instead of stripping essential moisture.",
              },
              {
                icon: Sparkles,
                title: "Botanical + Clinical",
                desc: "Medical-grade niacinamide, peptides, and hyaluronic acid paired with soothing rose hydrosols.",
              },
              {
                icon: HeartHandshake,
                title: "Certified Specialists",
                desc: "Your skin is treated solely by licensed cosmetic doctors and medical aestheticians.",
              },
            ].map((pillar, idx) => (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-white border border-[#FADADD] text-center shadow-xs"
              >
                <div className="w-14 h-14 rounded-full bg-[#FFF5F7] text-[#E85D75] flex items-center justify-center mx-auto mb-5">
                  <pillar.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#2D2426] mb-2">{pillar.title}</h3>
                <p className="text-sm text-[#6E5D61] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D75]">
              Client Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2D2426] mt-2">
              Real Results, Real Glow
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="p-7 rounded-3xl bg-[#FFF5F7]/60 border border-[#FADADD] flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex gap-1 text-[#E85D75]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#E85D75]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#2D2426] leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-[#FADADD]">
                  <p className="text-sm font-bold text-[#2D2426]">{t.name}</p>
                  <p className="text-xs text-[#E85D75] font-medium">{t.treatment}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/specialists"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] text-white font-semibold text-sm transition"
            >
              Meet Our Dermatology Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}