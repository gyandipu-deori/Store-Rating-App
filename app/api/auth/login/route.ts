import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const response = NextResponse.json({
    role: user.role,
  });

  response.cookies.set(
    "session",
    JSON.stringify({ id: user.id, role: user.role }),
    {
      httpOnly: true,
      path: "/",
      sameSite: "lax",
      secure: false, // localhost
    }
  );

  return response;
}