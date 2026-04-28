import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getTokenFromRequest, verifyToken } from "@/lib/auth";
import { ObjectId } from "mongodb";

async function currentUser(req) {
  const token = getTokenFromRequest(req);
  if (!token) return null;
  return verifyToken(token);
}

export async function GET(req, { params }) {
  const db = await getDb();
  const factory = await db.collection("factories").findOne({ slug: params.slug });
  if (!factory) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ factory });
}

export async function PATCH(req, { params }) {
  const me = await currentUser(req);
  if (!me) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = await getDb();
  const factory = await db.collection("factories").findOne({ slug: params.slug });
  if (!factory) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (me.role !== "admin" && String(factory.ownerId) !== me.sub) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const update = {
    name: body.name ?? factory.name,
    city: body.city ?? factory.city,
    category: body.category ?? factory.category,
    categories: body.categories ?? factory.categories,
    services: body.services ?? factory.services,
    products: body.products ?? factory.products,
    description: body.description ?? factory.description,
    minOrder: body.minOrder ?? factory.minOrder,
    paymentTerms: body.paymentTerms ?? factory.paymentTerms,
    deliveryTime: body.deliveryTime ?? factory.deliveryTime,
    phone: body.phone ?? factory.phone,
    whatsapp: body.whatsapp ?? factory.whatsapp,
    email: body.email ?? factory.email,
    logoUrl: body.logoUrl ?? factory.logoUrl,
    status: body.status ?? factory.status,
    verified: me.role === "admin" ? Boolean(body.verified ?? factory.verified) : factory.verified,
    updatedAt: new Date()
  };

  await db.collection("factories").updateOne({ _id: factory._id }, { $set: update });
  return NextResponse.json({ ok: true });
}
