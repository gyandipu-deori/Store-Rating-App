import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ success: true });

  // ❌ Clear session cookie
  response.cookies.set("session", "", {
    path: "/",
    expires: new Date(0),
  });

  return response;
}