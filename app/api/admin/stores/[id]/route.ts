import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

/* ---------- GET ONE STORE ---------- */
export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const store = await prisma.store.findUnique({
    where: { id: params.id },
    include: { ratings: true },
  });

  if (!store) {
    return NextResponse.json({ error: "Store not found" }, { status: 404 });
  }

  return NextResponse.json(store);
}

/* ---------- UPDATE STORE ---------- */
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { name, type, description, images, email, address, ownerId } =
    await req.json();

  if (images && images.length > 5) {
    return NextResponse.json(
      { error: "Maximum 5 images allowed" },
      { status: 400 }
    );
  }

  const updated = await prisma.store.update({
    where: { id: params.id },
    data: {
      name,
      type,
      description,
      images,
      email,
      address,
      ownerId: ownerId || null,
    },
  });

  return NextResponse.json(updated);
}

/* ---------- DELETE STORE ---------- */
export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  await prisma.store.delete({
    where: { id: params.id },
  });

  return NextResponse.json({ success: true });
}