import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { getTokenFromRequest, verifyToken } from "@/lib/auth";

async function currentUser(req) {
  const token = getTokenFromRequest(req);
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload) return null;
  return payload;
}

export async function GET(req) {
  const me = await currentUser(req);
  console.log("[API PROFILE] request", { userId: me?.sub, email: me?.email });
  if (!me) {
    console.log("[API PROFILE] unauthorized");
    return NextResponse.json({ user: null, factories: [] });
  }

  const db = await getDb();
  const user = await db.collection("users").findOne(
    { _id: new ObjectId(me.sub) },
    { projection: { passwordHash: 0 } }
  );

  if (!user) return NextResponse.json({ user: null, factories: [] });

  const factories = await db
    .collection("factories")
    .find({ ownerId: new ObjectId(me.sub) })
    .sort({ createdAt: -1 })
    .toArray();

  console.log("[API PROFILE] returning profile", { userId: me.sub, factoryCount: factories.length });
  return NextResponse.json({ user, factories });
}
