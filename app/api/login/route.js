// app/api/login/route.js
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { validateUser } from "../../../lib/users";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) return NextResponse.json({ error: "Missing" }, { status: 400 });

    const user = await validateUser(email, password);
    if (!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

    const token = jwt.sign(
      { sub: user.id, email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    const res = NextResponse.json({ success: true, role: user.role, name: user.name });
    res.cookies.set("authToken", token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });

    return res;
  } catch (err) {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
