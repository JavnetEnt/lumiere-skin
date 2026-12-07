// app/specialists/page.tsx
import React from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { Award, Calendar, CheckCircle2, Sparkles } from "lucide-react";

const SPECIALISTS_TEAM = [
  {
    name: "Dr. Amara Okafor, MBBS, MSc Derm",
    role: "Founder & Lead Cosmetic Dermatologist",
    experience: "10+ Years Clinical Experience",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=80",
    bio: "Dr. Amara specializes in melanin-safe corrective dermatology, stubborn hyperpigmentation, hormonal acne, and compromised skin barrier restoration.",
    specialties: [
      "Melasma & Hyperpigmentation Protocols",
      "Medical Acne Management",
      "3D Skin Diagnostic Consultations",
    ],
    schedule: "Tue, Thu & Sat (10:00 AM – 5:00 PM)",
  },
  {
    name: "Zainab Bello, LE",
    role: "Senior Medical Aesthetician",
    experience: "7+ Years Aesthetic Practice",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80",
    bio: "Zainab leads our hydro-dermabrasion and bridal glow programs, combining lymphatic facial sculpting with gentle enzymatic resurfacing.",
    specialties: [
      "Signature Rose HydraFacials",
      "Lymphatic Drainage & Sculpting",
      "Pre-Bridal Glow Regimens",
    ],
    schedule: "Mon – Fri (9:30 AM – 6:30 PM)",
  },
  {
    name: "Chidinma Eze, RN, BSN",
    role: "Clinical Aesthetic Nurse",
    experience: "6+ Years Clinical Nursing",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=80",
    bio: "Chidinma oversees collagen induction microneedling, bio-revitalization infusions, and sensitive-skin LED phototherapy protocols.",
    specialties: [
      "Collagen Renewal Microneedling",
      "Acne Scar Revision",
      "Pink LED Barrier Phototherapy",
    ],
    schedule: "Wed – Sat (10:00 AM – 7:00 PM)",
  },
];

export default function SpecialistsPage() {
  return (
    <div>
      <PageHeader
        title="Meet Our Skincare Specialists"
        breadcrumb="Specialists"
        subtitle="Board-certified dermatologists, aesthetic nurses, and licensed skin therapists dedicated to your skin health."
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {SPECIALISTS_TEAM.map((doc, idx) => (
            <div
              key={idx}
              className={`grid lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 rounded-3xl border border-[#FADADD] ${
                idx % 2 === 1 ? "bg-[#FFF5F7]/60" : "bg-white"
              }`}
            >
              {/* Portrait */}
              <div className="lg:col-span-4">
                <div className="rounded-2xl overflow-hidden border-2 border-[#FADADD] aspect-[4/4]">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Bio & Credentials */}
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFF5F7] text-[#E85D75] text-xs font-semibold border border-[#FADADD]">
                    <Award className="w-3.5 h-3.5" />
                    {doc.experience}
                  </span>
                  <span className="text-xs font-medium text-[#6E5D61]">
                    Clinic Hours: {doc.schedule}
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#2D2426]">
                    {doc.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#E85D75] mt-1">{doc.role}</p>
                </div>

                <p className="text-sm sm:text-base text-[#6E5D61] leading-relaxed">
                  {doc.bio}
                </p>

                <div className="pt-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2D2426] mb-3">
                    Clinical Focus Areas
                  </p>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {doc.specialties.map((spec, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center gap-2 p-3 rounded-xl bg-white border border-[#FADADD] text-xs font-medium text-[#2D2426]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#E85D75] shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] text-white text-xs font-semibold transition"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Consultation with {doc.name.split(",")[0]}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 bg-[#FFF5F7] border-t border-[#FADADD]">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-5">
          <Sparkles className="w-8 h-8 text-[#E85D75] mx-auto" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#2D2426]">
            Not Sure Which Specialist Fits Your Skin Goals?
          </h2>
          <p className="text-sm sm:text-base text-[#6E5D61] max-w-xl mx-auto">
            Start with our 30-minute 3D Digital Skin Scan and we will match you with the
            right practitioner and treatment roadmap.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] text-white text-sm font-semibold transition"
          >
            Schedule Diagnostic Scan
          </Link>
        </div>
      </section>
    </div>
  );
}