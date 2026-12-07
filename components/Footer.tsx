// components/Footer.tsx
import React from "react";
import Link from "next/link";
import {
  Sparkles,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#FFF5F7] border-t border-[#FADADD] text-[#2D2426]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-white border border-[#FADADD] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#E85D75]" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-[#2D2426]">
                  LUMIÈRE
                </span>
                <span className="block text-[10px] uppercase tracking-[0.25em] text-[#E85D75] -mt-1">
                  Skin & Aesthetics
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#6E5D61] leading-relaxed max-w-sm">
              Evidence-based dermatology, melanin-safe corrective facials, and
              barrier-first skincare formulations crafted in Lekki, Lagos.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white border border-[#FADADD] flex items-center justify-center text-[#2D2426] hover:bg-[#E85D75] hover:text-white hover:border-[#E85D75] transition"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white border border-[#FADADD] flex items-center justify-center text-[#2D2426] hover:bg-[#E85D75] hover:text-white hover:border-[#E85D75] transition"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="X / Twitter"
                className="w-9 h-9 rounded-full bg-white border border-[#FADADD] flex items-center justify-center text-[#2D2426] hover:bg-[#E85D75] hover:text-white hover:border-[#E85D75] transition"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#2D2426]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#6E5D61]">
              <li>
                <Link href="/about" className="hover:text-[#E85D75] transition">
                  About Clinic
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#E85D75] transition">
                  Treatments
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#E85D75] transition">
                  Glow Memberships
                </Link>
              </li>
              <li>
                <Link href="/specialists" className="hover:text-[#E85D75] transition">
                  Specialists
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-[#E85D75] transition">
                  Skincare Journal
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Treatments */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#2D2426]">
              Signature Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#6E5D61]">
              <li>
                <Link href="/services" className="hover:text-[#E85D75] transition">
                  Signature Rose HydraFacial
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#E85D75] transition">
                  Melanin-Safe Chemical Peels
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#E85D75] transition">
                  Collagen Renewal Microneedling
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#E85D75] transition">
                  Pink LED Barrier Phototherapy
                </Link>
              </li>
              <li>
                <Link href="/#shop" className="hover:text-[#E85D75] transition">
                  Lumière Apothecary Shop
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#2D2426]">
              Visit Our Sanctuary
            </h3>
            <ul className="space-y-3 text-sm text-[#6E5D61]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E85D75] shrink-0 mt-0.5" />
                <span>14 Admiralty Way, Lekki Phase 1, Lagos</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E85D75] shrink-0" />
                <span>+234 800 555 0199</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E85D75] shrink-0" />
                <span>hello@lumiereskin.ng</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#E85D75] shrink-0 mt-0.5" />
                <span>Mon – Sat: 9:00 AM – 7:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-[#FADADD] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E5D61]">
          <p>
            © {new Date().getFullYear()} Lumière Skin & Aesthetics. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/contact" className="hover:text-[#E85D75] transition">
              Book Consultation
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 hover:text-[#E85D75] transition"
            >
              Staff Portal
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}