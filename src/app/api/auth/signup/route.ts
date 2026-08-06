import { NextResponse } from "next/server";
import { db } from "@/db";
import { users, otpCodes } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";
import { createUserSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { role, name, email, mobile, dob, address, gender, courseOrDept, semesterOrDesignation, otp } = body;

    if (!role || !name || !email || !mobile || !otp) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const otpRows = await db
      .select()
      .from(otpCodes)
      .where(and(eq(otpCodes.email, email), eq(otpCodes.purpose, "signup"), eq(otpCodes.consumed, false)))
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

    const [newUser] = await db
      .insert(users)
      .values({ role, name, email, mobile, dob, address, gender, courseOrDept, semesterOrDesignation })
      .returning();

    await createUserSession({ userId: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role });

    return NextResponse.json({ success: true, message: "Account created successfully" });
  } catch (error) {
    console.error("Error during signup:", error);
    return NextResponse.json({ error: "Signup failed" }, { status: 500 });
  }
}