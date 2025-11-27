import { NextResponse } from "next/server";
import { addUser } from "../../../lib/users";

export async function POST(req) {
  try {
    const { name, email, password, role } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // Basic server-side email validation
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!emailRe.test(email)) return NextResponse.json({ error: "Invalid email" }, { status: 400 });

    await addUser({ name, email, password, role });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Signup failed" }, { status: 400 });
  }
}
