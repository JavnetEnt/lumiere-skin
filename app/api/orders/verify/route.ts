// app/api/orders/verify/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface IncomingOrderItem {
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
      totalAmountNaira,
    } = body;

    if (!reference) {
      return NextResponse.json(
        { success: false, error: "Missing Paystack transaction reference." },
        { status: 400 }
      );
    }

    const paystackSecret = process.env.PAYSTACK_SECRET_KEY;
    if (!paystackSecret) {
      return NextResponse.json(
        {
          success: false,
          error: "Server PAYSTACK_SECRET_KEY is not configured.",
        },
        { status: 500 }
      );
    }

    // 1. Verify transaction directly with Paystack API
    const verifyRes = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${paystackSecret}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }
    );

    const verifyData = await verifyRes.json();

    if (
      !verifyRes.ok ||
      !verifyData.status ||
      verifyData.data?.status !== "success"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            verifyData.message ||
            "Paystack could not confirm payment. Check that public and secret keys match (Test vs Live).",
        },
        { status: 400 }
      );
    }

    const paidAmountKobo = Number(verifyData.data.amount || 0);
    const verifiedAmountNaira =
      Math.round(paidAmountKobo / 100) || Number(totalAmountNaira) || 0;

    // 2. Prevent duplicate saves if webhook already recorded this paystackRef
    const existingOrder = await prisma.order.findUnique({
      where: { paystackRef: reference },
      include: { items: true },
    });

    if (existingOrder) {
      return NextResponse.json({
        success: true,
        order: existingOrder,
      });
    }

    // 3. Create Order + nested OrderItem records matching your Prisma schema
    const lineItems: IncomingOrderItem[] = Array.isArray(items) ? items : [];

    const order = await prisma.order.create({
      data: {
        paystackRef: reference,
        customerName: customerName || "Lumière Client",
        customerEmail: customerEmail || verifyData.data.customer?.email || "",
        deliveryAddress: deliveryAddress || "Clinic Pickup / Lagos",
        totalAmountNaira: verifiedAmountNaira,
        paymentStatus: "PAID",
        items: {
          create: lineItems.map((item) => ({
            productId: item.id,
            name: item.name,
            unitPrice: Number(item.price) || 0,
            quantity: Number(item.quantity) || 1,
          })),
        },
      },
      include: { items: true },
    });

    // 4. Send Resend confirmation email via REST API (non-blocking, zero extra packages)
    if (process.env.RESEND_API_KEY && order.customerEmail) {
      try {
        const fromEmail =
          process.env.RESEND_FROM_EMAIL ||
          "Lumière Skin & Aesthetics <onboarding@resend.dev>";

        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [order.customerEmail],
            subject: `Lumière Apothecary Order Confirmed (${reference})`,
            html: `
              <div style="font-family: sans-serif; color: #2D2426; max-width: 560px; margin: 0 auto;">
                <h2 style="color: #E85D75;">Thank you for your Lumière order, ${order.customerName}!</h2>
                <p>Your payment of <strong>₦${order.totalAmountNaira.toLocaleString()}</strong> has been confirmed.</p>
                <p><strong>Reference:</strong> ${reference}</p>
                <p><strong>Delivery Address:</strong> ${order.deliveryAddress}</p>
                <p style="font-size: 13px; color: #6E5D61;">Our Lekki apothecary team is preparing your formulas for dispatch.</p>
              </div>
            `,
          }),
        });
      } catch (emailErr) {
        console.error("Resend email warning (order still saved):", emailErr);
      }
    }

    return NextResponse.json({ success: true, order });
  } catch (error) {
    console.error("Order verification server error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Internal server error verifying order",
      },
      { status: 500 }
    );
  }
}