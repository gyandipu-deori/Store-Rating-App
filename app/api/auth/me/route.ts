import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const cookieHeader = req.headers.get("cookie");

  if (!cookieHeader) {
    return NextResponse.json({ loggedIn: false }, { status: 401 });
  }

  const sessionCookie = cookieHeader
    .split("; ")
    .find((c) => c.startsWith("session="));

  if (!sessionCookie) {
    return NextResponse.json({ loggedIn: false }, { status: 401 });
  }

  const session = JSON.parse(
    decodeURIComponent(sessionCookie.split("=")[1])
  );

  return NextResponse.json({
    loggedIn: true,
    role: session.role,
  });
}