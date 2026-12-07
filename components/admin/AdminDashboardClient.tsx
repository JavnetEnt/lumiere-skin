// components/admin/AdminDashboardClient.tsx
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Calendar,
  ShoppingBag,
  LogOut,
  Phone,
  Clock,
  CheckCircle2,
  Package,
  TrendingUp,
} from "lucide-react";

type BookingStatus = "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";

export interface SerializedBooking {
  id: string;
  fullName: string;
  email: string | null;
  phone: string;
  skinConcern: string;
  treatment: string;
  preferredDate: string;
  notes: string | null;
  status: BookingStatus;
  createdAt: string;
}

export interface SerializedOrder {
  id: string;
  paystackRef: string;
  customerName: string;
  customerEmail: string;
  deliveryAddress: string;
  totalAmountNaira: number;
  paymentStatus: string;
  createdAt: string;
  items: {
    id: string;
    name: string;
    unitPrice: number;
    quantity: number;
  }[];
}

const STATUS_STYLES: Record<BookingStatus, string> = {
  PENDING: "bg-amber-50 text-amber-700 border-amber-200",
  CONFIRMED: "bg-[#FFF5F7] text-[#E85D75] border-[#FADADD]",
  COMPLETED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  CANCELLED: "bg-gray-100 text-gray-600 border-gray-200",
};

export default function AdminDashboardClient({
  initialBookings,
  orders,
}: {
  initialBookings: SerializedBooking[];
  orders: SerializedOrder[];
}) {
  const router = useRouter();
  const [bookings, setBookings] = useState<SerializedBooking[]>(initialBookings);
  const [activeTab, setActiveTab] = useState<"bookings" | "orders">("bookings");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const totalRevenue = orders
    .filter((o) => o.paymentStatus === "PAID")
    .reduce((sum, o) => sum + o.totalAmountNaira, 0);

  const pendingCount = bookings.filter((b) => b.status === "PENDING").length;

  const filteredBookings =
    statusFilter === "ALL"
      ? bookings
      : bookings.filter((b) => b.status === statusFilter);

  const handleStatusChange = async (id: string, newStatus: BookingStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
        );
      } else {
        alert("Failed to update status.");
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#FFF5F7]/40 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-[#FADADD]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D75]">
              Lumière Operations
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2D2426] mt-0.5">
              Clinic & Apothecary Dashboard
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFF5F7] hover:bg-[#E85D75] text-[#2D2426] hover:text-white border border-[#FADADD] text-xs font-semibold transition self-start sm:self-auto cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-6 rounded-2xl border border-[#FADADD] flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FFF5F7] text-[#E85D75] flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#6E5D61]">Total Bookings</p>
              <p className="text-2xl font-bold text-[#2D2426]">{bookings.length}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#FADADD] flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#6E5D61]">Pending Confirmation</p>
              <p className="text-2xl font-bold text-[#2D2426]">{pendingCount}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#FADADD] flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FFF5F7] text-[#E85D75] flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#6E5D61]">Verified Product Orders</p>
              <p className="text-2xl font-bold text-[#2D2426]">{orders.length}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#FADADD] flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#6E5D61]">Apothecary Sales</p>
              <p className="text-2xl font-bold text-[#B83B5E]">
                ₦{totalRevenue.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("bookings")}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                activeTab === "bookings"
                  ? "bg-[#E85D75] text-white"
                  : "bg-white text-[#6E5D61] border border-[#FADADD]"
              }`}
            >
              Consultation Bookings ({bookings.length})
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                activeTab === "orders"
                  ? "bg-[#E85D75] text-white"
                  : "bg-white text-[#6E5D61] border border-[#FADADD]"
              }`}
            >
              Paystack Orders ({orders.length})
            </button>
          </div>

          {activeTab === "bookings" && (
            <div className="flex flex-wrap gap-1.5">
              {["ALL", "PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                    statusFilter === st
                      ? "bg-[#2D2426] text-white"
                      : "bg-white text-[#6E5D61] border border-[#FADADD]"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tab 1: Consultation Bookings */}
        {activeTab === "bookings" && (
          <div className="bg-white rounded-3xl border border-[#FADADD] overflow-hidden">
            {filteredBookings.length === 0 ? (
              <div className="p-12 text-center text-sm text-[#6E5D61]">
                No consultation bookings found for this filter.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FFF5F7] border-b border-[#FADADD] text-[11px] uppercase tracking-wider text-[#6E5D61]">
                      <th className="py-4 px-6">Client</th>
                      <th className="py-4 px-6">Treatment & Concern</th>
                      <th className="py-4 px-6">Preferred Date</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6">Update Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#FADADD]/60 text-sm">
                    {filteredBookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-[#FFF5F7]/30">
                        <td className="py-4 px-6">
                          <p className="font-bold text-[#2D2426]">{booking.fullName}</p>
                          <p className="text-xs text-[#6E5D61] flex items-center gap-1 mt-0.5">
                            <Phone className="w-3 h-3 text-[#E85D75]" />
                            {booking.phone}
                          </p>
                          {booking.email && (
                            <p className="text-xs text-[#6E5D61]">{booking.email}</p>
                          )}
                        </td>

                        <td className="py-4 px-6">
                          <p className="font-semibold text-[#2D2426]">
                            {booking.treatment}
                          </p>
                          <p className="text-xs text-[#6E5D61] mt-0.5">
                            {booking.skinConcern}
                          </p>
                          {booking.notes && (
                            <p className="text-xs text-[#6E5D61] italic mt-1">
                              &ldquo;{booking.notes}&rdquo;
                            </p>
                          )}
                        </td>

                        <td className="py-4 px-6 text-xs font-semibold text-[#2D2426]">
                          {booking.preferredDate}
                        </td>

                        <td className="py-4 px-6">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold border ${
                              STATUS_STYLES[booking.status]
                            }`}
                          >
                            {booking.status}
                          </span>
                        </td>

                        <td className="py-4 px-6">
                          <select
                            disabled={updatingId === booking.id}
                            value={booking.status}
                            onChange={(e) =>
                              handleStatusChange(
                                booking.id,
                                e.target.value as BookingStatus
                              )
                            }
                            className="px-3 py-2 rounded-xl bg-[#FFF5F7]/60 border border-[#FADADD] text-xs font-semibold text-[#2D2426] focus:outline-none focus:border-[#E85D75] cursor-pointer"
                          >
                            <option value="PENDING">PENDING</option>
                            <option value="CONFIRMED">CONFIRMED</option>
                            <option value="COMPLETED">COMPLETED</option>
                            <option value="CANCELLED">CANCELLED</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Verified Paystack Orders */}
        {activeTab === "orders" && (
          <div className="grid md:grid-cols-2 gap-6">
            {orders.length === 0 ? (
              <div className="md:col-span-2 bg-white p-12 rounded-3xl border border-[#FADADD] text-center text-sm text-[#6E5D61]">
                No product orders recorded yet.
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-3xl p-6 border border-[#FADADD] space-y-4"
                >
                  <div className="flex items-start justify-between gap-2 border-b border-[#FADADD]/60 pb-4">
                    <div>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                        <CheckCircle2 className="w-3 h-3" />
                        {order.paymentStatus}
                      </span>
                      <h3 className="text-base font-bold text-[#2D2426] mt-2">
                        {order.customerName}
                      </h3>
                      <p className="text-xs text-[#6E5D61]">{order.customerEmail}</p>
                      <p className="text-xs text-[#6E5D61] mt-0.5">
                        Delivery: {order.deliveryAddress}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-lg font-bold text-[#B83B5E]">
                        ₦{order.totalAmountNaira.toLocaleString()}
                      </p>
                      <p className="text-[11px] font-mono text-[#6E5D61] mt-1">
                        {order.paystackRef}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6E5D61] flex items-center gap-1.5">
                      <Package className="w-3.5 h-3.5 text-[#E85D75]" />
                      Items Purchased
                    </p>
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between text-xs bg-[#FFF5F7]/60 px-3.5 py-2 rounded-xl"
                      >
                        <span className="font-medium text-[#2D2426]">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="font-semibold text-[#6E5D61]">
                          ₦{(item.unitPrice * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}