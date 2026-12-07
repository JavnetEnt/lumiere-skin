// app/api/orders/verify/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface IncomingCartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      reference,
      customerName,
      customerEmail,
      deliveryAddress,
      items,
    }: {
      reference: string;
      customerName: string;
      customerEmail: string;
      deliveryAddress: string;
      items: IncomingCartItem[];
    } = body;

    if (!reference || !customerEmail || !items?.length) {
      return NextResponse.json(
        { error: "Missing transaction reference, email, or cart items." },
        { status: 400 }
      );
    }

    // Prevent duplicate fulfillment if already verified
    const existingOrder = await prisma.order.findUnique({
      where: { paystackRef: reference },
      include: { items: true },
    });

    if (existingOrder) {
      return NextResponse.json({ success: true, order: existingOrder });
    }

    const secretKey = process.env.PAYSTACK_SECRET_KEY;
    if (!secretKey) {
      return NextResponse.json(
        { error: "Server Paystack secret key is not configured." },
        { status: 500 }
      );
    }

    // Verify transaction directly with Paystack API
    const verifyRes = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${secretKey}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }
    );

    const verifyJson = await verifyRes.json();

    if (!verifyRes.ok || !verifyJson.status || verifyJson.data?.status !== "success") {
      return NextResponse.json(
        { error: "Paystack transaction could not be verified as successful." },
        { status: 400 }
      );
    }

    // Confirm paid amount (in kobo) matches expected Naira total
    const expectedTotalNaira = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const paidAmountKobo = Number(verifyJson.data.amount);

    if (paidAmountKobo < expectedTotalNaira * 100) {
      return NextResponse.json(
        { error: "Paid amount does not match order subtotal." },
        { status: 400 }
      );
    }

    // Persist verified order & line items in PostgreSQL
    const order = await prisma.order.create({
      data: {
        paystackRef: reference,
        customerName: customerName || "Guest Customer",
        customerEmail,
        deliveryAddress: deliveryAddress || "Clinic Pickup",
        totalAmountNaira: expectedTotalNaira,
        paymentStatus: "PAID",
        items: {
          create: items.map((item) => ({
            productId: item.id,
            name: item.name,
            unitPrice: item.price,
            quantity: item.quantity,
          })),
        },
      },
      include: { items: true },
    });

    return NextResponse.json({ success: true, order }, { status: 201 });
  } catch (error) {
    console.error("Paystack order verification error:", error);
    return NextResponse.json(
      { error: "Internal server error verifying order." },
      { status: 500 }
    );
  }
}