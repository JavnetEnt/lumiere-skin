// app/api/admin/login/route.ts
import { NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, createAdminToken } from "@/lib/adminAuth";

export async function POST(req: Request) {
  try {
    const { password } = await req.json();
    const expectedPassword = process.env.ADMIN_PASSWORD || "lumiere-admin-2026";

    if (!password || password !== expectedPassword) {
      return NextResponse.json(
        { error: "Invalid clinic staff passcode." },
        { status: 401 }
      );
    }

    const token = await createAdminToken();
    const res = NextResponse.json({ success: true });

    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12, // 12 hours
    });

    return res;
  } catch {
    return NextResponse.json(
      { error: "Unable to process login." },
      { status: 500 }
    );
  }
}