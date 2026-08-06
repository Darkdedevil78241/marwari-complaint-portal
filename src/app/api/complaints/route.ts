import { NextResponse } from "next/server";
import { db } from "@/db";
import { complaints } from "@/db/schema";
import { eq, desc, ilike, or, and, sql, count } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const category = searchParams.get("category");
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const priority = searchParams.get("priority");
    const email = searchParams.get("email");

    const offset = (page - 1) * limit;

    const whereConditions = [];

    if (category) {
      whereConditions.push(ilike(complaints.category, `%${category}%`));
    }
    if (status) {
      whereConditions.push(eq(complaints.status, status));
    }
    if (priority) {
      whereConditions.push(eq(complaints.priority, priority));
    }
    if (email) {
      whereConditions.push(eq(complaints.reporterEmail, email));
    }
    if (search) {
      whereConditions.push(
        or(
          ilike(complaints.title, `%${search}%`),
          ilike(complaints.description, `%${search}%`),
          ilike(complaints.location, `%${search}%`)
        )
      );
    }

    const whereClause = whereConditions.length > 0 ? and(...whereConditions) : undefined;

    const result = await db
      .select()
      .from(complaints)
      .where(whereClause)
      .orderBy(desc(complaints.createdAt))
      .limit(limit)
      .offset(offset);

    const countResult = await db
      .select({ count: count() })
      .from(complaints)
      .where(whereClause);

    const total = Number(countResult[0]?.count ?? 0);

    return NextResponse.json({
      data: result,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Error fetching complaints:", error);
    return NextResponse.json(
      { error: "Failed to fetch complaints" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      title,
      description,
      category,
      location,
      reporterName,
      reporterEmail,
      priority = "medium",
    } = body;

    if (!title || !description || !category || !location || !reporterName || !reporterEmail) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const [newComplaint] = await db
      .insert(complaints)
      .values({
        title,
        description,
        category,
        location,
        reporterName,
        reporterEmail,
        priority,
        status: "pending",
      })
      .returning();

    return NextResponse.json(
      { data: newComplaint, message: "Complaint submitted successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating complaint:", error);
    return NextResponse.json(
      { error: "Failed to create complaint" },
      { status: 500 }
    );
  }
}