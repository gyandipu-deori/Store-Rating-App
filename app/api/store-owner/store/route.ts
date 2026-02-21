import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

/* ---------- GET STORE ---------- */
export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session");

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: ownerId } = JSON.parse(session.value);

  let store = await prisma.store.findFirst({
    where: { ownerId },
  });

  // ✅ Auto-create store if missing
  if (!store) {
    const owner = await prisma.user.findUnique({
      where: { id: ownerId },
    });

    if (!owner) {
      return NextResponse.json(
        { error: "Owner not found" },
        { status: 404 }
      );
    }

    store = await prisma.store.create({
      data: {
        ownerId: owner.id,
        name: "",
        type: "",
        description: "",
        email: owner.email,      // REQUIRED ✔
        address: owner.address,  // REQUIRED ✔
        images: [],              // Json ✔
      },
    });
  }

  return NextResponse.json(store);
}

/* ---------- UPDATE STORE ---------- */
export async function PUT(req: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get("session");

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: ownerId } = JSON.parse(session.value);
  const { name, type, description } = await req.json();

  const store = await prisma.store.findFirst({
    where: { ownerId },
  });

  if (!store) {
    return NextResponse.json({ error: "Store not found" }, { status: 404 });
  }

  const updated = await prisma.store.update({
    where: { id: store.id },
    data: {
      name,
      type,
      description,
    },
  });

  return NextResponse.json(updated);
}