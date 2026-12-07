// app/admin/page.tsx
import React from "react";
import { redirect } from "next/navigation";
import { verifyAdminSession } from "@/lib/adminAuth";
import { prisma } from "@/lib/prisma";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const isAuthenticated = await verifyAdminSession();

  if (!isAuthenticated) {
    redirect("/admin/login");
  }

  const [bookings, orders] = await Promise.all([
    prisma.consultationBooking.findMany({
      orderBy: { createdAt: "desc" },
    }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: { items: true },
    }),
  ]);

  const serializedBookings = bookings.map((b) => ({
    ...b,
    createdAt: b.createdAt.toISOString(),
  }));

  const serializedOrders = orders.map((o) => ({
    ...o,
    createdAt: o.createdAt.toISOString(),
  }));

  return (
    <AdminDashboardClient
      initialBookings={serializedBookings}
      orders={serializedOrders}
    />
  );
}