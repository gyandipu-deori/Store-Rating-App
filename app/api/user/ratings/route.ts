import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { userId, storeId, value } = await req.json();

    if (!userId || !storeId || value < 1 || value > 5) {
      return NextResponse.json(
        { error: "Invalid data" },
        { status: 400 }
      );
    }

    // Prevent duplicate rating
    const existing = await prisma.rating.findUnique({
      where: {
        userId_storeId: { userId, storeId },
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "You already rated this store" },
        { status: 400 }
      );
    }

    await prisma.rating.create({
      data: {
        value,
        userId,
        storeId,
      },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to submit rating" },
      { status: 500 }
    );
  }
}