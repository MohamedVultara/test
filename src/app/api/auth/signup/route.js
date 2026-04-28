import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { hashPassword, signToken, COOKIE_NAME } from "@/lib/auth";
import { ObjectId } from "mongodb";

export async function POST(req) {
  const body = await req.json();
  const email = String(body.email || "").toLowerCase().trim();
  const password = String(body.password || "");
  const name = String(body.name || "").trim();
  const role = body.role === "factory" ? "factory" : "buyer";
  console.log("[AUTH SIGNUP] attempt", { email, name, role });

  if (!email || password.length < 8 || !name) {
    console.log("[AUTH SIGNUP] invalid input", { email, name, role });
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const db = await getDb();
  const users = db.collection("users");

  const exists = await users.findOne({ email });
  if (exists) {
    console.log("[AUTH SIGNUP] email exists", { email });
    return NextResponse.json({ error: "Email already exists" }, { status: 409 });
  }

  const passwordHash = await hashPassword(password);
  const result = await users.insertOne({
    email,
    passwordHash,
    name,
    role,
    createdAt: new Date(),
    updatedAt: new Date()
  });

  const token = signToken({ sub: String(result.insertedId), email, role, name });

  const res = NextResponse.json({ ok: true, user: { id: String(result.insertedId), email, role, name } });
  res.headers.set(
    "Set-Cookie",
    `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`
  );
  return res;
}
