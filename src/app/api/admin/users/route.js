import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getTokenFromRequest, verifyToken } from "@/lib/auth";

export async function GET(req) {
  const token = getTokenFromRequest(req);
  if (!token) return NextResponse.json({ error:"Unauthorized" }, { status:401 });
  const payload = verifyToken(token);
  if (!payload || payload.role !== "admin") return NextResponse.json({ error:"Forbidden" }, { status:403 });
  const db = await getDb();
  const users = await db.collection("users").find({}, { projection:{ passwordHash:0 } }).sort({ createdAt:-1 }).toArray();
  return NextResponse.json({ users });
}
