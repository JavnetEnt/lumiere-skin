// components/PageHeader.tsx
import React from "react";
import Link from "next/link";

interface PageHeaderProps {
  title: string;
  breadcrumb: string;
  subtitle?: string;
  backgroundImage?: string;
}

const DEFAULT_PAGE_IMAGES: Record<string, string> = {
  about:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1600&q=80",
  "about us":
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1600&q=80",
  services:
    "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1600&q=80",
  treatments:
    "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1600&q=80",
  shop:
    "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=1600&q=80",
  pricing:
    "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1600&q=80",
  specialists:
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80",
  journal:
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1600&q=80",
  contact:
    "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1600&q=80",
};

export default function PageHeader({
  title,
  breadcrumb,
  subtitle,
  backgroundImage,
}: PageHeaderProps) {
  const key = breadcrumb.trim().toLowerCase();
  const resolvedImage =
    backgroundImage ||
    DEFAULT_PAGE_IMAGES[key] ||
    DEFAULT_PAGE_IMAGES.about;

  return (
    <section className="relative overflow-hidden py-24 sm:py-32 flex items-center justify-center text-center bg-[#2D2426]">
      {/* Full-Bleed Background Picture */}
      <img
        src={resolvedImage}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Dark Translucent Overlay */}
      <div className="absolute inset-0 bg-[#1A1315]/70" />

      {/* Centered Title & Breadcrumb */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        <h1 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-wider text-white">
          {title}
        </h1>

        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center justify-center gap-2.5 text-sm font-medium"
        >
          <Link href="/" className="text-white/90 hover:text-white transition">
            Home
          </Link>
          <span className="text-white/60 text-xs">•</span>
          <span className="text-[#F4B8C2] font-semibold">{breadcrumb}</span>
        </nav>

        {subtitle && (
          <p className="text-xs sm:text-sm text-white/80 max-w-xl mx-auto pt-2 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}