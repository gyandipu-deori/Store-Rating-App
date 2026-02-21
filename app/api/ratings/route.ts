import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const cookieHeader = req.headers.get("cookie");

  if (!cookieHeader) {
    return NextResponse.json({ error: "LOGIN_REQUIRED" }, { status: 401 });
  }

  const sessionCookie = cookieHeader
    .split("; ")
    .find((c) => c.startsWith("session="));

  if (!sessionCookie) {
    return NextResponse.json({ error: "LOGIN_REQUIRED" }, { status: 401 });
  }

  const session = JSON.parse(
    decodeURIComponent(sessionCookie.split("=")[1])
  );

  if (session.role !== "USER") {
    return NextResponse.json(
      { error: "ONLY_USERS_CAN_RATE" },
      { status: 403 }
    );
  }

  const { storeId, value } = await req.json();

  if (!storeId || value < 1 || value > 5) {
    return NextResponse.json({ error: "Invalid rating" }, { status: 400 });
  }

  const rating = await prisma.rating.upsert({
    where: {
      userId_storeId: {
        userId: session.id,
        storeId,
      },
    },
    update: { value },
    create: {
      userId: session.id,
      storeId,
      value,
    },
  });

  return NextResponse.json(rating);
}