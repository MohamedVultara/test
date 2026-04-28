import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getTokenFromRequest, hashPassword, verifyToken } from "@/lib/auth";
import { slugify } from "@/lib/slug";

async function currentUser(req) {
  const token = getTokenFromRequest(req);
  if (!token) return null;
  return verifyToken(token);
}

export async function POST(req) {
  const me = await currentUser(req);
  if (!me || me.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const email = String(body.email || "").toLowerCase().trim();
  const password = String(body.password || "Password123!").trim();
  const name = String(body.name || "").trim();

  if (!email || !password || !name) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const db = await getDb();
  const users = db.collection("users");
  const factories = db.collection("factories");

  const existing = await users.findOne({ email });
  let userId = existing?._id;
  if (!existing) {
    const passwordHash = await hashPassword(password);
    const result = await users.insertOne({
      email,
      passwordHash,
      name,
      role: "factory",
      createdAt: new Date(),
      updatedAt: new Date()
    });
    userId = result.insertedId;
  }

  const slug = slugify(body.slug || name);

  await factories.updateOne(
    { slug },
    {
      $setOnInsert: {
        ownerId: userId,
        ownerEmail: email,
        name,
        slug,
        city: String(body.city || "10th of Ramadan"),
        category: String(body.category || "general"),
        categories: Array.isArray(body.categories) ? body.categories : [],
        services: Array.isArray(body.services) ? body.services : [],
        products: Array.isArray(body.products) ? body.products : [],
        description: String(body.description || ""),
        minOrder: Number(body.minOrder || 0),
        paymentTerms: String(body.paymentTerms || ""),
        deliveryTime: String(body.deliveryTime || ""),
        phone: String(body.phone || ""),
        whatsapp: String(body.whatsapp || ""),
        email,
        logoUrl: String(body.logoUrl || ""),
        verified: false,
        status: "draft",
        createdAt: new Date(),
        updatedAt: new Date()
      }
    },
    { upsert: true }
  );

  return NextResponse.json({ ok: true });
}
