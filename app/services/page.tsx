// app/services/page.tsx
"use client";

import React, { useState } from "react";
import PageHeader from "@/components/PageHeader";
import {
  Clock,
  Sparkles,
  CheckCircle2,
  Calendar,
  Shield,
  Droplets,
} from "lucide-react";

interface ServiceDetail {
  id: string;
  title: string;
  category: "Hydration & Glow" | "Corrective Peels" | "Collagen & Laser" | "Body Care";
  duration: string;
  downtime: string;
  price: string;
  idealFor: string;
  image: string;
  overview: string;
  steps: string[];
}

const SERVICES_DATA: ServiceDetail[] = [
  {
    id: "rose-hydrafacial",
    title: "Signature Rose HydraFacial",
    category: "Hydration & Glow",
    duration: "60 Mins",
    downtime: "Zero Downtime",
    price: "₦45,000",
    idealFor: "Dehydrated, congested, or dull skin needing instant radiance",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80",
    overview:
      "Our flagship 4-stage hydro-dermabrasion facial gently vacuums congested pores while saturating the skin with rosewater hydrosols, multi-weight hyaluronic acid, and soothing peptides.",
    steps: [
      "Gentle oat-milk double cleanse and ultrasonic pore softening",
      "Painless vortex extraction to clear blackheads and excess sebum",
      "Botanical rosewater & hyaluronic acid infusion",
      "Pink LED phototherapy to calm redness and lock in glow",
    ],
  },
  {
    id: "luminous-peel",
    title: "Luminous Melanin-Safe Chemical Peel",
    category: "Corrective Peels",
    duration: "45 Mins",
    downtime: "1–2 Days Light Flaking",
    price: "₦55,000",
    idealFor: "Post-acne dark marks, melasma, and uneven skin tone",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    overview:
      "A calibrated blend of mandelic, lactic, and tranexamic acids formulated specifically to lift excess pigment on Fitzpatrick IV–VI skin tones without triggering rebound inflammation.",
    steps: [
      "Digital pigment depth assessment and barrier prep",
      "Layered mandelic + tranexamic acid application",
      "Neutralizing mineral mist and cooling cryo-globe massage",
      "Ceramide barrier recovery mask and SPF 50+ shield",
    ],
  },
  {
    id: "collagen-microneedling",
    title: "Collagen Renewal Microneedling",
    category: "Collagen & Laser",
    duration: "75 Mins",
    downtime: "24–48 Hours Mild Pinkness",
    price: "₦85,000",
    idealFor: "Textured acne scars, enlarged pores, and fine lines",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80",
    overview:
      "Controlled micro-channels stimulate fresh collagen and elastin synthesis while delivering sterile copper-peptide and niacinamide serums deep into the dermis.",
    steps: [
      "Topical numbing application for a comfortable experience",
      "Precision depth-controlled microneedling pass",
      "Sterile growth-factor and copper-peptide serum infusion",
      "Soothing centella bio-cellulose recovery mask",
    ],
  },
  {
    id: "velvet-body-polish",
    title: "Velvet Rose Full-Body Brightening",
    category: "Body Care",
    duration: "90 Mins",
    downtime: "Zero Downtime",
    price: "₦70,000",
    idealFor: "Body hyperpigmentation, rough texture, and pre-event prep",
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=900&q=80",
    overview:
      "An indulgent resurfacing ritual combining lactic acid body exfoliation, crushed rose-petal polish, and whipped shea-ceramide hydration.",
    steps: [
      "Warm aromatic steam towel compress",
      "Gentle lactic acid and rose-quartz micro-polish",
      "Brightening licorice-root body mask wrap",
      "Deep hydration seal with rosehip & squalane body oil",
    ],
  },
];

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<ServiceDetail>(SERVICES_DATA[0]);
  const [booked, setBooked] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");

  const handleQuickBook = (e: React.FormEvent) => {
    e.preventDefault();
    setBooked(true);
    setTimeout(() => setBooked(false), 5000);
  };

  return (
    <div>
      <PageHeader
        title="Clinical Skincare Services"
        breadcrumb="Services"
        subtitle="Explore our customized facials, corrective peels, and collagen therapies tailored to your skin goals."
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Left Sidebar: Treatment Selector & Quick Booking (Aesthetic services.html layout) */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-[#FFF5F7] rounded-3xl p-6 border border-[#FADADD] space-y-3">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#2D2426] px-2">
                  Select Treatment Protocol
                </h2>
                <div className="space-y-2">
                  {SERVICES_DATA.map((service) => {
                    const active = selectedService.id === service.id;
                    return (
                      <button
                        key={service.id}
                        onClick={() => {
                          setSelectedService(service);
                          setBooked(false);
                        }}
                        className={`w-full text-left px-4 py-3.5 rounded-2xl text-sm font-semibold transition flex items-center justify-between cursor-pointer ${
                          active
                            ? "bg-[#E85D75] text-white shadow-sm"
                            : "bg-white text-[#2D2426] hover:border-[#E85D75] border border-[#FADADD]"
                        }`}
                      >
                        <span>{service.title}</span>
                        <span
                          className={`text-xs ${
                            active ? "text-white/90" : "text-[#E85D75]"
                          }`}
                        >
                          {service.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sidebar Booking Card */}
              <div className="bg-white rounded-3xl p-6 border border-[#FADADD] shadow-sm">
                <h3 className="text-lg font-bold text-[#2D2426]">
                  Book {selectedService.title}
                </h3>
                <p className="text-xs text-[#6E5D61] mt-1 mb-5">
                  Reserve your session directly with our front desk.
                </p>

                {booked ? (
                  <div className="p-4 rounded-2xl bg-[#FFF5F7] border border-[#FADADD] text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-[#E85D75] mx-auto" />
                    <p className="text-sm font-bold text-[#2D2426]">Slot Requested!</p>
                    <p className="text-xs text-[#6E5D61]">
                      We&apos;ll call {guestPhone} shortly to confirm your{" "}
                      {selectedService.title}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleQuickBook} className="space-y-3.5">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF5F7]/60 border border-[#FADADD] text-xs text-[#2D2426] focus:outline-none focus:border-[#E85D75]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone / WhatsApp Number"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF5F7]/60 border border-[#FADADD] text-xs text-[#2D2426] focus:outline-none focus:border-[#E85D75]"
                    />
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF5F7]/60 border border-[#FADADD] text-xs text-[#2D2426] focus:outline-none focus:border-[#E85D75]"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] text-white text-xs font-semibold transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                      Request Appointment ({selectedService.price})
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Main Panel: Active Treatment Details */}
            <div className="lg:col-span-8 space-y-8">
              <div className="rounded-3xl overflow-hidden border border-[#FADADD] aspect-[16/9]">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-[#FFF5F7] text-[#E85D75] text-xs font-semibold border border-[#FADADD]">
                    {selectedService.category}
                  </span>
                  <span className="text-2xl font-bold text-[#B83B5E]">
                    {selectedService.price}
                  </span>
                </div>

                <h2 className="text-3xl font-bold text-[#2D2426]">
                  {selectedService.title}
                </h2>
                <p className="text-base text-[#6E5D61] leading-relaxed">
                  {selectedService.overview}
                </p>
              </div>

              {/* Quick Specs Bar */}
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#FFF5F7] border border-[#FADADD] flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#E85D75] shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase text-[#6E5D61]">Duration</p>
                    <p className="text-sm font-bold text-[#2D2426]">
                      {selectedService.duration}
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFF5F7] border border-[#FADADD] flex items-center gap-3">
                  <Shield className="w-5 h-5 text-[#E85D75] shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase text-[#6E5D61]">Recovery</p>
                    <p className="text-sm font-bold text-[#2D2426]">
                      {selectedService.downtime}
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFF5F7] border border-[#FADADD] flex items-center gap-3">
                  <Droplets className="w-5 h-5 text-[#E85D75] shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase text-[#6E5D61]">Skin Type</p>
                    <p className="text-sm font-bold text-[#2D2426]">All Melanin Tones</p>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Protocol */}
              <div className="p-7 rounded-3xl bg-[#FFF5F7]/50 border border-[#FADADD] space-y-4">
                <h3 className="text-lg font-bold text-[#2D2426] flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#E85D75]" />
                  What Happens During Your Session
                </h3>
                <div className="space-y-3">
                  {selectedService.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#E85D75] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-sm text-[#2D2426] leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}