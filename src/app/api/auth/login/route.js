import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { comparePassword, signToken, COOKIE_NAME } from "@/lib/auth";

export async function POST(req) {
  const body = await req.json();
  const email = String(body.email || "").toLowerCase().trim();
  const password = String(body.password || "");
  console.log("[AUTH LOGIN] attempt", { email });

  if (!email || !password) {
    console.log("[AUTH LOGIN] invalid input", { email });
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const db = await getDb();
  const user = await db.collection("users").findOne({ email });
  if (!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

  const ok = await comparePassword(password, user.passwordHash);
  if (!ok) {
    console.log("[AUTH LOGIN] invalid credentials", { email });
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  console.log("[AUTH LOGIN] success", { email, userId: String(user._id) });
  const token = signToken({
    sub: String(user._id),
    email: user.email,
    role: user.role,
    name: user.name
  });

  const res = NextResponse.json({ ok: true, user: { id: String(user._id), email: user.email, role: user.role, name: user.name } });
  res.headers.set(
    "Set-Cookie",
    `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`
  );
  return res;
}
