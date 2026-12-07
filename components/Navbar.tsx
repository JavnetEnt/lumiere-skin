// components/Navbar.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  MapPin,
  Clock,
  Sparkles,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Treatments" },
  { href: "/pricing", label: "Pricing" },
  { href: "/specialists", label: "Specialists" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
    { href: "/shop", label: "Shop" },
];
export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, openCart } = useCart();

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-[#FFF5F7] border-b border-[#FADADD] text-xs text-[#6E5D61]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#E85D75]" />
              +234 800 555 0199
            </span>
            <span className="hidden md:flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#E85D75]" />
              14 Admiralty Way, Lekki Phase 1, Lagos
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#E85D75]" />
              Mon – Sat: 9:00 AM – 7:00 PM
            </span>
          </div>

          {/* Inline Social Brand SVGs */}
          <div className="flex items-center gap-3 text-[#2D2426]">
            <a
              href="#"
              aria-label="Instagram"
              className="hover:text-[#E85D75] transition"
            >
              <svg
                className="w-3.5 h-3.5"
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
              className="hover:text-[#E85D75] transition"
            >
              <svg
                className="w-3.5 h-3.5"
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
              className="hover:text-[#E85D75] transition"
            >
              <svg
                className="w-3.5 h-3.5"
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
      </div>

      {/* Sticky Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#FADADD]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-[#FFF5F7] border border-[#FADADD] flex items-center justify-center">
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

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#2D2426]">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition ${
                    isActive
                      ? "text-[#E85D75] font-semibold"
                      : "hover:text-[#E85D75]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Cart + Book CTA */}
          <div className="flex items-center gap-3">
            <button
              onClick={openCart}
              aria-label="Open shopping bag"
              className="relative p-2.5 rounded-full bg-[#FFF5F7] border border-[#FADADD] text-[#2D2426] hover:border-[#E85D75] transition cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 text-[#E85D75]" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E85D75] text-white text-[11px] font-bold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-flex px-6 py-2.5 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] text-white text-sm font-semibold shadow-sm transition"
            >
              Book Consultation
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#2D2426] hover:bg-[#FFF5F7]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#FADADD] px-4 pt-2 pb-6 space-y-2">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2 text-sm font-medium ${
                    isActive ? "text-[#E85D75] font-semibold" : "text-[#2D2426]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center w-full mt-3 py-3 rounded-full bg-[#E85D75] text-white text-sm font-semibold"
            >
              Book Consultation
            </Link>
          </div>
        )}
      </header>
    </>
  );
}