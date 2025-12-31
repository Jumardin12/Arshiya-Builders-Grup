import { NextRequest, NextResponse } from "next/server";
import { db } from "@/server/db";
import { portfolio } from "@/server/db/schema";
import { nanoid } from "nanoid";
import { auth } from "@/lib/auth";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const items = await db.select().from(portfolio).orderBy(desc(portfolio.createdAt));
    return NextResponse.json(items);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch portfolio" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, description, imageUrl, category } = await request.json();

    if (!title || !imageUrl || !category) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const [newItem] = await db.insert(portfolio).values({
      id: nanoid(),
      title,
      description: description || "",
      imageUrl,
      category,
    }).returning();

    return NextResponse.json(newItem, { status: 201 });
  } catch (error) {
    console.error("Portfolio POST error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
