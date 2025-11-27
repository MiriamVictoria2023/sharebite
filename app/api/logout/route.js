// app/api/logout/route.js
import { NextResponse } from "next/server";
export function POST() {
  const res = NextResponse.json({ success: true });
  res.cookies.set("authToken", "", { path: "/", maxAge: 0 });
  return res;
}
