// app/contact/page.tsx
"use client";

import React, { useState } from "react";
import PageHeader from "@/components/PageHeader";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "3D Digital Skin Consultation",
    date: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.name,
          email: form.email,
          phone: form.phone,
          concern: form.service,
          treatment: form.service,
          date: form.date || new Date().toISOString().split("T")[0],
          notes: form.message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Unable to submit consultation request.");
      }

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({
          name: "",
          email: "",
          phone: "",
          service: "3D Digital Skin Consultation",
          date: "",
          message: "",
        });
      }, 6000);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Contact & Book a Visit"
        breadcrumb="Contact"
        subtitle="Visit our Lekki sanctuary, message our skincare concierge on WhatsApp, or book your consultation online."
      />

      {/* 4 Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: MapPin,
                title: "Clinic Address",
                line1: "14 Admiralty Way",
                line2: "Lekki Phase 1, Lagos",
              },
              {
                icon: Phone,
                title: "Phone & WhatsApp",
                line1: "+234 800 555 0199",
                line2: "+234 809 444 0122",
              },
              {
                icon: Mail,
                title: "Email Concierge",
                line1: "hello@lumiereskin.ng",
                line2: "bookings@lumiereskin.ng",
              },
              {
                icon: Clock,
                title: "Opening Hours",
                line1: "Mon – Sat: 9:00 AM – 7:00 PM",
                line2: "Sunday: By Private Appointment",
              },
            ].map((card, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#FFF5F7]/70 border border-[#FADADD] text-center space-y-2.5"
              >
                <div className="w-12 h-12 rounded-full bg-white text-[#E85D75] border border-[#FADADD] flex items-center justify-center mx-auto">
                  <card.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#2D2426]">{card.title}</h3>
                <p className="text-xs text-[#6E5D61]">{card.line1}</p>
                <p className="text-xs text-[#6E5D61]">{card.line2}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Split Map & Consultation Inquiry Form */}
      <section className="pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#FADADD] min-h-[380px] bg-[#FFF5F7]">
              <iframe
                title="Lumière Skin & Aesthetics Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=3.4550%2C6.4300%2C3.4850%2C6.4550&layer=mapnik&marker=6.4425%2C3.4700"
                className="w-full h-full min-h-[380px] border-0"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-7 bg-[#FFF5F7]/50 rounded-3xl p-7 sm:p-10 border border-[#FADADD]">
              <div className="mb-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D75]">
                  Get In Touch
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#2D2426] mt-1">
                  Send Us a Message or Book Now
                </h2>
                <p className="text-sm text-[#6E5D61] mt-1">
                  Fill out the form below and our front desk will confirm within 30 minutes.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-white border border-[#FADADD] text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#E85D75] mx-auto" />
                  <h3 className="text-xl font-bold text-[#2D2426]">
                    Inquiry & Booking Saved!
                  </h3>
                  <p className="text-sm text-[#6E5D61] max-w-md mx-auto">
                    Thank you, <span className="font-semibold">{form.name}</span>. Your
                    request has been logged and our patient coordinator will reach out
                    shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#2D2426] mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Tolu Adeyemi"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#FADADD] text-sm focus:outline-none focus:border-[#E85D75]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#2D2426] mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="tolu@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#FADADD] text-sm focus:outline-none focus:border-[#E85D75]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#2D2426] mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+234 801 234 5678"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#FADADD] text-sm focus:outline-none focus:border-[#E85D75]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#2D2426] mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#FADADD] text-sm focus:outline-none focus:border-[#E85D75]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#2D2426] mb-1.5">
                      Treatment or Membership Interest
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#FADADD] text-sm focus:outline-none focus:border-[#E85D75]"
                    >
                      <option>3D Digital Skin Consultation</option>
                      <option>Signature Rose HydraFacial</option>
                      <option>Luminous Melanin-Safe Chemical Peel</option>
                      <option>Collagen Renewal Microneedling</option>
                      <option>Glow Membership Inquiry</option>
                      <option>Skincare Product Recommendation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#2D2426] mb-1.5">
                      Skin Concerns or Notes
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your skin goals, allergies, or preferred time of day..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#FADADD] text-sm focus:outline-none focus:border-[#E85D75]"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-[#B83B5E] bg-white border border-[#FADADD] px-4 py-3 rounded-xl">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] disabled:opacity-60 text-white font-semibold text-sm transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {loading ? "Submitting..." : "Submit Booking & Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}