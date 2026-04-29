import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { getTokenFromRequest, verifyToken } from "@/lib/auth";
import { slugify } from "@/lib/slug";

async function currentUser(req) {
  const token = getTokenFromRequest(req);
  if (!token) return null;
  return verifyToken(token);
}

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const db = await getDb();
  const { searchParams } = new URL(req.url);
  const q = String(searchParams.get("q") || "").trim().toLowerCase();
  const category = String(searchParams.get("category") || "all");
  const all = searchParams.get("all") === "1";

  const me = await currentUser(req);
  const query = (all && me?.role === "admin") ? {} : { status: "published" };
  if (!all && category !== "all") query.category = category;

  const list = await db.collection("factories").find(query).sort({ createdAt: -1 }).toArray();
  const filtered = q
    ? list.filter(f => [f.name, f.city, f.category, ...(f.categories||[]), ...(f.services||[])].join(" ").toLowerCase().includes(q))
    : list;

  return NextResponse.json({ factories: filtered });
}

export async function POST(req) {
  const me = await currentUser(req);
  if (!me) return NextResponse.json({ error:"Unauthorized" }, { status:401 });
  if (!["factory","admin"].includes(me.role)) return NextResponse.json({ error:"Forbidden" }, { status:403 });

  const body = await req.json();
  const db = await getDb();
  const name = String(body.name || "").trim();
  const slug = slugify(body.slug || name);
  if (!name || !slug) return NextResponse.json({ error:"Invalid input" }, { status:400 });

  const exists = await db.collection("factories").findOne({ slug });
  if (exists) return NextResponse.json({ error:"Factory name already taken" }, { status:409 });

  const doc = {
    ownerId: new ObjectId(me.sub), ownerEmail: me.email,
    name, slug,
    city: String(body.city || "").trim(),
    category: String(body.category || "general"),
    categories: [], services: [], products: [],
    description: String(body.description || ""),
    minOrder: Number(body.minOrder || 0),
    paymentTerms: String(body.paymentTerms || ""),
    deliveryTime: String(body.deliveryTime || ""),
    phone: String(body.phone || ""), whatsapp: String(body.whatsapp || ""),
    email: String(body.email || me.email), logoUrl: "",
    verified: false, status: "draft",
    createdAt: new Date(), updatedAt: new Date()
  };

  const result = await db.collection("factories").insertOne(doc);
  return NextResponse.json({ ok:true, factoryId: String(result.insertedId) });
}
