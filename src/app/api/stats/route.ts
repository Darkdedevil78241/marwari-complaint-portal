import { NextResponse } from "next/server";
import { db } from "@/db";
import { complaints } from "@/db/schema";
import { eq, count, sql } from "drizzle-orm";

export async function GET() {
  try {
    const totalResult = await db.select({ count: count() }).from(complaints);
    const pendingResult = await db
      .select({ count: count() })
      .from(complaints)
      .where(eq(complaints.status, "pending"));
    const inProgressResult = await db
      .select({ count: count() })
      .from(complaints)
      .where(eq(complaints.status, "in-progress"));
    const resolvedResult = await db
      .select({ count: count() })
      .from(complaints)
      .where(eq(complaints.status, "resolved"));

    const categoryResults = await db
      .select({
        category: complaints.category,
        count: count(),
      })
      .from(complaints)
      .groupBy(complaints.category);

    return NextResponse.json({
      total: totalResult[0]?.count ?? 0,
      pending: pendingResult[0]?.count ?? 0,
      inProgress: inProgressResult[0]?.count ?? 0,
      resolved: resolvedResult[0]?.count ?? 0,
      byCategory: categoryResults,
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
