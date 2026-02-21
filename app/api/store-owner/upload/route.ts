import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import path from "path";
import fs from "fs/promises";
import { randomUUID } from "crypto";

export async function POST(req: Request) {
  /* ---------- AUTH ---------- */
  const cookieStore = await cookies();
  const session = cookieStore.get("session");

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: ownerId } = JSON.parse(session.value);

  /* ---------- STORE ---------- */
  const store = await prisma.store.findFirst({
    where: { ownerId },
  });

  if (!store) {
    return NextResponse.json({ error: "Store not found" }, { status: 404 });
  }

  /* ---------- FILES ---------- */
  const formData = await req.formData();
  const files = formData.getAll("images") as File[];

  if (!files || files.length === 0) {
    return NextResponse.json({ error: "No files uploaded" }, { status: 400 });
  }

  // existing images (JSON → string[])
  const existingImages = Array.isArray(store.images)
    ? (store.images as string[])
    : [];

  if (existingImages.length + files.length > 5) {
    return NextResponse.json(
      { error: "Maximum 5 images allowed" },
      { status: 400 }
    );
  }

  /* ---------- UPLOAD DIR ---------- */
  const uploadDir = path.join(
    process.cwd(),
    "public",
    "uploads",
    "stores",
    store.id
  );

  await fs.mkdir(uploadDir, { recursive: true });

  const savedPaths: string[] = [];

  /* ---------- SAVE FILES ---------- */
  for (const file of files) {
    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = path.extname(file.name) || ".jpg";
    const filename = `${randomUUID()}${ext}`;

    await fs.writeFile(
      path.join(uploadDir, filename),
      buffer
    );

    savedPaths.push(`/uploads/stores/${store.id}/${filename}`);
  }

  /* ---------- UPDATE STORE ---------- */
  const updated = await prisma.store.update({
    where: { id: store.id },
    data: {
      images: [...existingImages, ...savedPaths], // JSON field
    },
  });

  return NextResponse.json({
    success: true,
    images: updated.images,
  });
}