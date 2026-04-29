import { MongoClient } from "mongodb";
import bcrypt from "bcryptjs";

const uri = process.env.MONGODB_URI || "mongodb://mongo:27017/wasla";
const adminEmail = process.env.ADMIN_EMAIL || "admin@wasla.local";
const adminPassword = process.env.ADMIN_PASSWORD || "Admin@12345";

const demoUsers = [
  { email: adminEmail, password: adminPassword, name: "Admin", role: "admin" },
  { email: "startex@demo.local", password: "Password123!", name: "Startex Textile", role: "factory" },
  { email: "cleopatra@demo.local", password: "Password123!", name: "Ceramica Cleopatra", role: "factory" },
  { email: "hegaz@demo.local", password: "Password123!", name: "Misr Elhegaz", role: "factory" },
  { email: "buyer@demo.local", password: "Password123!", name: "Ahmed Retailer", role: "buyer" },
];

const demoFactories = [
  {
    ownerEmail: "startex@demo.local", name: "Startex Textile", slug: "startex-textile",
    city: "10th of Ramadan", category: "textiles",
    categories: ["Textiles","Fabric","Garments"], services: ["Cut & sew","Dyeing","Finishing"],
    products: [
      { id:"p1", name:"Premium Cotton T-Shirt", price:20, unit:"piece", minQty:100, availability:"in_stock", description:"100% Egyptian cotton, available in all sizes and custom colors.", images:[] },
      { id:"p2", name:"Fabric Roll (Cotton)", price:500, unit:"roll", minQty:10, availability:"in_stock", description:"High-quality cotton fabric, 60-inch width, 100 meters per roll.", images:[] },
      { id:"p3", name:"Men's Polo Shirt", price:45, unit:"piece", minQty:50, availability:"limited", description:"Pique cotton polo, embroidery available.", images:[] },
    ],
    description:"Leading textile manufacturer in 10th of Ramadan. Producing premium Egyptian cotton garments and fabrics since 1998.",
    minOrder:1500, paymentTerms:"Cash on delivery / bank transfer", deliveryTime:"3-7 days",
    phone:"01000000001", whatsapp:"01000000001", email:"startex@demo.local", verified:true, status:"published"
  },
  {
    ownerEmail: "cleopatra@demo.local", name: "Ceramica Cleopatra", slug: "ceramica-cleopatra",
    city: "10th of Ramadan", category: "ceramics",
    categories: ["Ceramics","Tiles","Bathroom"], services: ["Wholesale supply","Bulk orders"],
    products: [
      { id:"p1", name:"Premium Floor Tile 60x60", price:90, unit:"box", minQty:50, availability:"in_stock", description:"Polished porcelain tiles, 60x60cm, 4 pcs/box. Available in 12 colors.", images:[] },
      { id:"p2", name:"Bathroom Wall Tile Set", price:75, unit:"box", minQty:40, availability:"in_stock", description:"Glazed ceramic wall tiles, 30x60cm, 8 pcs/box.", images:[] },
    ],
    description:"High-quality ceramic and porcelain tiles. Competing with imported tiles at domestic prices.",
    minOrder:3000, paymentTerms:"Cash / transfer", deliveryTime:"4-10 days",
    phone:"01000000002", whatsapp:"01000000002", email:"cleopatra@demo.local", verified:true, status:"published"
  },
  {
    ownerEmail: "hegaz@demo.local", name: "Misr Elhegaz Plastics", slug: "misr-elhegaz",
    city: "10th of Ramadan", category: "plastics",
    categories: ["Plastics","Pipes","Fittings"], services: ["Industrial plastics","PVC products"],
    products: [
      { id:"p1", name:"PVC Pipe 4-inch", price:120, unit:"piece", minQty:200, availability:"in_stock", description:"ISO-certified PVC pressure pipes, 4-inch diameter, 6-meter length.", images:[] },
      { id:"p2", name:"Pipe Fittings Set", price:25, unit:"piece", minQty:500, availability:"in_stock", description:"UPVC fittings — elbows, tees, couplings. Pressure rated.", images:[] },
    ],
    description:"PVC and plastic pipe manufacturer. ISO 9001 certified. Supplying contractors across Egypt.",
    minOrder:2000, paymentTerms:"Bank transfer", deliveryTime:"3-7 days",
    phone:"01000000003", whatsapp:"01000000003", email:"hegaz@demo.local", verified:true, status:"published"
  }
];

async function waitForMongo() {
  for (let i = 0; i < 60; i++) {
    try { const c = new MongoClient(uri); await c.connect(); return c; }
    catch { await new Promise(r => setTimeout(r, 2000)); }
  }
  throw new Error("MongoDB not available");
}

async function main() {
  const client = await waitForMongo();
  const db = client.db();
  const done = await db.collection("app_meta").findOne({ _id: "bootstrap_v2" });
  if (done) { console.log("Bootstrap already done"); await client.close(); return; }

  for (const u of demoUsers) {
    const passwordHash = await bcrypt.hash(u.password, 10);
    await db.collection("users").updateOne(
      { email: u.email },
      { $setOnInsert: { email:u.email, passwordHash, name:u.name, role:u.role, createdAt:new Date(), updatedAt:new Date() } },
      { upsert: true }
    );
  }

  for (const f of demoFactories) {
    const owner = await db.collection("users").findOne({ email: f.ownerEmail });
    if (!owner) continue;
    await db.collection("factories").updateOne(
      { slug: f.slug },
      { $setOnInsert: { ...f, ownerId: owner._id, createdAt:new Date(), updatedAt:new Date() } },
      { upsert: true }
    );
  }

  await db.collection("app_meta").insertOne({ _id:"bootstrap_v2", createdAt:new Date() });
  console.log("Bootstrap v2 completed — Wasla is ready!");
  await client.close();
}

main().catch(err => { console.error(err); process.exit(1); });
