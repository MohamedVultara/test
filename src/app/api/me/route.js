import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { COOKIE_NAME, hashPassword, verifyToken } from "@/lib/auth";
import { getDb } from "@/lib/db";

function getToken(req) {
  const cookie = req.headers.get("cookie") || "";
  const match = cookie.match(new RegExp(`${COOKIE_NAME}=([^;]+)`));
  if (!match) return null;
  return decodeURIComponent(match[1]);
}

export async function GET(req) {
  const token = getToken(req);
  if (!token) {
    console.log("[API ME] GET no token");
    return NextResponse.json({ user: null });
  }

  const payload = verifyToken(token);
  if (!payload) {
    console.log("[API ME] GET invalid token");
    return NextResponse.json({ user: null });
  }

  console.log("[API ME] GET", { userId: payload.sub, email: payload.email });
  const db = await getDb();
  const user = await db.collection("users").findOne(
    { _id: new ObjectId(payload.sub) },
    { projection: { passwordHash: 0 } }
  );

  return NextResponse.json({ user: user || null });
}

export async function POST(req) {
  const token = getToken(req);
  if (!token) {
    console.log("[API ME] POST no token");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = verifyToken(token);
  if (!payload) {
    console.log("[API ME] POST invalid token");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").toLowerCase().trim();
  const password = String(body.password || "").trim();
  console.log("[API ME] POST", { userId: payload.sub, email, name, updatePassword: Boolean(password) });

  if (!name || !email) {
    return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
  }

  const db = await getDb();
  const users = db.collection("users");
  const existing = await users.findOne({ email, _id: { $ne: new ObjectId(payload.sub) } });
  if (existing) {
    return NextResponse.json({ error: "Email is already in use" }, { status: 409 });
  }

  const update = {
    name,
    email,
    updatedAt: new Date()
  };

  if (password) {
    update.passwordHash = await hashPassword(password);
  }

  await users.updateOne({ _id: new ObjectId(payload.sub) }, { $set: update });

  const user = await users.findOne(
    { _id: new ObjectId(payload.sub) },
    { projection: { passwordHash: 0 } }
  );

  return NextResponse.json({ user });
}
