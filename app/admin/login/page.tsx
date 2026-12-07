// app/admin/login/page.tsx
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Sparkles, ArrowRight } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Invalid passcode.");
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[75vh] flex items-center justify-center bg-gradient-to-br from-[#FFF5F7] via-white to-[#FFF5F7] px-4 py-16">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 border border-[#FADADD] shadow-xl shadow-[#E85D75]/5 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-[#FFF5F7] border border-[#FADADD] flex items-center justify-center mx-auto">
            <Sparkles className="w-5 h-5 text-[#E85D75]" />
          </div>
          <h1 className="text-2xl font-bold text-[#2D2426]">
            Clinic Staff Portal
          </h1>
          <p className="text-xs text-[#6E5D61]">
            Enter the Lumière staff passcode to manage bookings and orders.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#2D2426] mb-1.5">
              Staff Passcode
            </label>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FFF5F7]/60 border border-[#FADADD] text-sm text-[#2D2426] focus:outline-none focus:border-[#E85D75]"
              />
              <Lock className="w-4 h-4 text-[#E85D75] absolute left-3.5 top-3.5" />
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-[#B83B5E] bg-[#FFF5F7] border border-[#FADADD] px-3.5 py-2.5 rounded-xl">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] disabled:opacity-60 text-white font-semibold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? "Signing In..." : "Access Dashboard"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}