import { NextResponse } from "next/server";
import { db } from "@/db";
import { users, otpCodes } from "@/db/schema";
import { eq } from "drizzle-orm";
import { generateOtp } from "@/lib/auth";
import { sendOtpEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const { email, purpose } = await request.json();
    if (!email || !purpose) {
      return NextResponse.json({ error: "Email and purpose are required" }, { status: 400 });
    }

    if (purpose === "login") {
      const existing = await db.select().from(users).where(eq(users.email, email));
      if (existing.length === 0) {
        return NextResponse.json({ error: "No account found with this email. Please sign up first." }, { status: 404 });
      }
    }

    if (purpose === "signup") {
      const existing = await db.select().from(users).where(eq(users.email, email));
      if (existing.length > 0) {
        return NextResponse.json({ error: "An account with this email already exists. Please login instead." }, { status: 409 });
      }
    }

    const code = generateOtp();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await db.insert(otpCodes).values({ email, code, purpose, expiresAt });
    try {
      await sendOtpEmail(email, code, purpose);
    } catch (emailError) {
      console.error("Resend email error:", emailError);
      return NextResponse.json(
        { error: "Could not send email. This test account can only email the address registered with the sender's Resend account." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "OTP sent to your email" });
  } catch (error) {
    console.error("Error sending OTP:", error);
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}