import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

/* ---------- GET ALL STORES (ADMIN) ---------- */
export async function GET() {
  try {
    const stores = await prisma.store.findMany({
      include: {
        ratings: {
          select: { value: true },
        },
      },
    });

    const formatted = stores.map((store) => {
      const total = store.ratings.reduce(
        (sum, r) => sum + r.value,
        0
      );

      const avg =
        store.ratings.length > 0
          ? total / store.ratings.length
          : 0;

      return {
        id: store.id,
        name: store.name,
        type: store.type,
        description: store.description,
        images: store.images ?? [],
        email: store.email,
        address: store.address,
        averageRating: Number(avg.toFixed(1)),
        ratingCount: store.ratings.length,
      };
    });

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("GET /admin/stores error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stores" },
      { status: 500 }
    );
  }
}

/* ---------- CREATE STORE (ADMIN) ---------- */
export async function POST(req: Request) {
  try {
    const {
      name,
      type,
      description,
      images,
      email,
      address,
      ownerId,
    } = await req.json();

    if (!name || !type || !description || !email || !address) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    if (images && images.length > 5) {
      return NextResponse.json(
        { error: "Maximum 5 images allowed" },
        { status: 400 }
      );
    }

    const store = await prisma.store.create({
      data: {
        name,
        type,
        description,
        images: images ?? [],
        email,
        address,
        ownerId: ownerId || null,
      },
    });

    return NextResponse.json(store);
  } catch (error) {
    console.error("POST /admin/stores error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}