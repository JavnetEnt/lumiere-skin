// app/api/bookings/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, email, phone, concern, treatment, date, notes } = body;

    if (!fullName || !phone || !treatment || !date) {
      return NextResponse.json(
        { error: "Full name, phone, treatment, and date are required." },
        { status: 400 }
      );
    }

    const booking = await prisma.consultationBooking.create({
      data: {
        fullName: String(fullName).trim(),
        email: email ? String(email).trim() : null,
        phone: String(phone).trim(),
        skinConcern: concern ? String(concern) : "General Consultation",
        treatment: String(treatment),
        preferredDate: String(date),
        notes: notes ? String(notes).trim() : null,
      },
    });

    return NextResponse.json({ success: true, booking }, { status: 201 });
  } catch (error) {
    console.error("Booking creation error:", error);
    return NextResponse.json(
      { error: "Unable to save consultation booking." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const bookings = await prisma.consultationBooking.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    return NextResponse.json({ bookings });
  } catch (error) {
    console.error("Fetch bookings error:", error);
    return NextResponse.json(
      { error: "Unable to load bookings." },
      { status: 500 }
    );
  }
}