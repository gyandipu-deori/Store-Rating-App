import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const stores = await prisma.store.findMany({
      include: {
        ratings: {
          select: {
            value: true,
          },
        },
      },
    });

    const formatted = stores.map((store) => {
      const total = store.ratings.reduce(
        (sum, r) => sum + r.value,
        0
      );

      const avgRating =
        store.ratings.length > 0
          ? total / store.ratings.length
          : 0;

      return {
        id: store.id,
        name: store.name,
        type: store.type,
        description: store.description,
        images: store.images ?? [],
        avgRating: Number(avgRating.toFixed(1)),
      };
    });

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("GET /api/stores error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stores" },
      { status: 500 }
    );
  }
}