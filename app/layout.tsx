// app/layout.tsx
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://lumiere-skin-aesthetics.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lumière Skin & Aesthetics | Clinical Skincare & Glow Studio in Lagos",
    template: "%s | Lumière Skin & Aesthetics",
  },
  description:
    "Personalized dermatological facials, melanin-safe chemical peels, collagen microneedling, and barrier-first skincare formulas in Lekki Phase 1, Lagos.",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: "Lumière Skin & Aesthetics",
    title: "Lumière Skin & Aesthetics | Radiant, Healthy Skin Backed by Gentle Science",
    description:
      "Book a 3D digital skin consultation or shop clinical barrier-safe skincare formulas in Lekki Phase 1, Lagos.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Lumière Skin & Aesthetics treatment studio",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-[#2D2426] font-sans antialiased">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
        <Script
          src="https://js.paystack.co/v1/inline.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}