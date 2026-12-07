// app/api/webhooks/paystack/route.ts
import crypto from "crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const secretKey = process.env.PAYSTACK_SECRET_KEY;
    if (!secretKey) {
      console.error("PAYSTACK_SECRET_KEY is not configured.");
      return NextResponse.json(
        { error: "Server configuration error." },
        { status: 500 }
      );
    }

    const signature = req.headers.get("x-paystack-signature");
    if (!signature) {
      return NextResponse.json(
        { error: "Missing x-paystack-signature header." },
        { status: 401 }
      );
    }

    // Read raw body string for exact HMAC SHA-512 verification
    const rawBody = await req.text();

    const expectedHash = crypto
      .createHmac("sha512", secretKey)
      .update(rawBody)
      .digest("hex");

    // Constant-time comparison to prevent timing attacks
    const signatureBuffer = Buffer.from(signature, "utf8");
    const expectedBuffer = Buffer.from(expectedHash, "utf8");

    if (
      signatureBuffer.length !== expectedBuffer.length ||
      !crypto.timingSafeEqual(signatureBuffer, expectedBuffer)
    ) {
      return NextResponse.json(
        { error: "Invalid Paystack webhook signature." },
        { status: 401 }
      );
    }

    const event = JSON.parse(rawBody);

    // Handle successful charge events
    if (event.event === "charge.success" && event.data?.status === "success") {
      const reference: string | undefined = event.data.reference;
      const paidAmountKobo = Number(event.data.amount || 0);

      if (!reference) {
        return NextResponse.json({ received: true }, { status: 200 });
      }

      const existingOrder = await prisma.order.findUnique({
        where: { paystackRef: reference },
      });

      if (existingOrder) {
        // Confirm paid amount meets or exceeds order subtotal before marking PAID
        if (
          existingOrder.paymentStatus !== "PAID" &&
          paidAmountKobo >= existingOrder.totalAmountNaira * 100
        ) {
          await prisma.order.update({
            where: { paystackRef: reference },
            data: { paymentStatus: "PAID" },
          });
        }
      } else {
        // Fallback: create a PAID order record from webhook metadata if client callback dropped
        const meta = event.data.metadata || {};
        const customerEmail =
          event.data.customer?.email || "webhook-customer@lumiereskin.ng";

        await prisma.order.create({
          data: {
            paystackRef: reference,
            customerName: meta.customer_name || "Paystack Customer",
            customerEmail,
            deliveryAddress: meta.delivery_address || "Clinic Pickup / Pending Address",
            totalAmountNaira: Math.round(paidAmountKobo / 100),
            paymentStatus: "PAID",
          },
        });
      }
    }

    // Always return 200 OK quickly so Paystack does not retry
    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error("Paystack webhook processing error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed." },
      { status: 500 }
    );
  }
}