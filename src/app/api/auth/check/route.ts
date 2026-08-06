import { NextResponse } from "next/server";
import { isAdminSession } from "@/lib/auth";

export async function GET() {
  try {
    const isAdmin = await isAdminSession();
    return NextResponse.json({ isAdmin });
  } catch {
    return NextResponse.json({ isAdmin: false });
  }
}
