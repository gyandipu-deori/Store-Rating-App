import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import path from "path";
import fs from "fs/promises";
import { randomUUID } from "crypto";

export async function POST(req: Request) {
  const ownerId = req.headers.get("x-user-id");

  if (!ownerId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await req.formData();
  const files = formData.getAll("images") as File[];

  if (!files || files.length === 0) {
    return NextResponse.json({ error: "No files uploaded" }, { status: 400 });
  }

  if (files.length > 5) {
    return NextResponse.json(
      { error: "Maximum 5 images allowed" },
      { status: 400 }
    );
  }

  // Find store for this owner
  const store = await prisma.store.findFirst({
    where: { ownerId },
  });

  if (!store) {
    return NextResponse.json({ error: "Store not found" }, { status: 404 });
  }

  const uploadDir = path.join(
    process.cwd(),
    "public",
    "uploads",
    "stores",
    store.id
  );

  await fs.mkdir(uploadDir, { recursive: true });

  const savedPaths: string[] = [];

  for (const file of files) {
    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = path.extname(file.name) || ".jpg";
    const fileName = `${randomUUID()}${ext}`;
    const filePath = path.join(uploadDir, fileName);

    await fs.writeFile(filePath, buffer);

    savedPaths.push(`/uploads/stores/${store.id}/${fileName}`);
  }

  // Save image paths in DB
  const updated = await prisma.store.update({
    where: { id: store.id },
    data: {
      images: savedPaths,
    },
  });

  return NextResponse.json({
    success: true,
    images: updated.images,
  });
}