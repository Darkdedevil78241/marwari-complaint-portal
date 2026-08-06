import { NextResponse } from "next/server";
import { db } from "@/db";
import { users, otpCodes } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";
import { createUserSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const { email, otp } = await request.json();
    if (!email || !otp) {
      return NextResponse.json({ error: "Email and OTP are required" }, { status: 400 });
    }

    const otpRows = await db
      .select()
      .from(otpCodes)
      .where(and(eq(otpCodes.email, email), eq(otpCodes.purpose, "login"), eq(otpCodes.consumed, false)))
      .orderBy(desc(otpCodes.createdAt))
      .limit(1);

    if (otpRows.length === 0) {
      return NextResponse.json({ error: "No OTP request found. Please request a new code." }, { status: 400 });
    }

    const otpRow = otpRows[0];
    if (otpRow.code !== otp) {
      return NextResponse.json({ error: "Invalid OTP code" }, { status: 400 });
    }
    if (new Date(otpRow.expiresAt) < new Date()) {
      return NextResponse.json({ error: "OTP has expired. Please request a new code." }, { status: 400 });
    }

    await db.update(otpCodes).set({ consumed: true }).where(eq(otpCodes.id, otpRow.id));

    const result = await db.select().from(users).where(eq(users.email, email));
    if (result.length === 0) {
      return NextResponse.json({ error: "Account not found" }, { status: 404 });
    }

    const user = result[0];
    await createUserSession({ userId: user.id, email: user.email, name: user.name, role: user.role });

    return NextResponse.json({ success: true, name: user.name, role: user.role });
  } catch (error) {
    console.error("Error during login:", error);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}