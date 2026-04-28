import { MongoClient } from "mongodb";
import bcrypt from "bcryptjs";

const uri = process.env.MONGODB_URI || "mongodb://mongo:27017/wesal";
const adminEmail = process.env.ADMIN_EMAIL || "admin@wesal.local";
const adminPassword = process.env.ADMIN_PASSWORD || "Admin@12345";

const demoUsers = [
  {
    email: adminEmail,
    password: adminPassword,
    name: "Admin",
    role: "admin"
  },
  {
    email: "startex@demo.local",
    password: "Password123!",
    name: "Startex Textile",
    role: "factory"
  },
  {
    email: "cleopatra@demo.local",
    password: "Password123!",
    name: "Ceramica Cleopatra",
    role: "factory"
  },
  {
    email: "hegaz@demo.local",
    password: "Password123!",
    name: "Misr Elhegaz",
    role: "factory"
  }
];

const demoFactories = [
  {
    ownerEmail: "startex@demo.local",
    name: "Startex Textile",
    slug: "startex-textile",
    city: "10th of Ramadan",
    category: "textiles",
    categories: ["Textiles", "Fabric", "Garments"],
    services: ["Cut & sew", "Dyeing", "Finishing"],
    products: [
      { name: "Cotton T-Shirt", price: 20, unit: "piece", minQty: 100 },
      { name: "Fabric Roll", price: 500, unit: "roll", minQty: 10 }
    ],
    description: "Textile manufacturer in 10th of Ramadan.",
    minOrder: 1500,
    paymentTerms: "Cash on delivery / bank transfer",
    deliveryTime: "3-7 days",
    phone: "01000000001",
    whatsapp: "01000000001",
    email: "startex@demo.local",
    logoUrl: "",
    verified: true,
    status: "published"
  },
  {
    ownerEmail: "cleopatra@demo.local",
    name: "Ceramica Cleopatra",
    slug: "ceramica-cleopatra",
    city: "10th of Ramadan",
    category: "ceramics",
    categories: ["Ceramics", "Tiles", "Bathroom"],
    services: ["Wholesale supply", "Bulk orders"],
    products: [
      { name: "Floor Tiles", price: 90, unit: "box", minQty: 50 },
      { name: "Wall Tiles", price: 75, unit: "box", minQty: 40 }
    ],
    description: "Ceramic and porcelain tiles manufacturer.",
    minOrder: 3000,
    paymentTerms: "Cash / transfer",
    deliveryTime: "4-10 days",
    phone: "01000000002",
    whatsapp: "01000000002",
    email: "cleopatra@demo.local",
    logoUrl: "",
    verified: true,
    status: "published"
  },
  {
    ownerEmail: "hegaz@demo.local",
    name: "Misr Elhegaz",
    slug: "misr-elhegaz",
    city: "10th of Ramadan",
    category: "plastics",
    categories: ["Plastics", "Pipes", "Fittings"],
    services: ["Industrial plastics", "PVC products"],
    products: [
      { name: "PVC Pipe", price: 120, unit: "piece", minQty: 200 },
      { name: "Pipe Fittings", price: 25, unit: "piece", minQty: 500 }
    ],
    description: "Plastic and PVC manufacturer.",
    minOrder: 2000,
    paymentTerms: "Transfer",
    deliveryTime: "3-7 days",
    phone: "01000000003",
    whatsapp: "01000000003",
    email: "hegaz@demo.local",
    logoUrl: "",
    verified: true,
    status: "published"
  }
];

async function waitForMongo() {
  let last;
  for (let i = 0; i < 60; i++) {
    try {
      const client = new MongoClient(uri);
      await client.connect();
      return client;
    } catch (err) {
      last = err;
      await new Promise((r) => setTimeout(r, 2000));
    }
  }
  throw last;
}

async function main() {
  const client = await waitForMongo();
  const db = client.db();
  const meta = db.collection("app_meta");

  const done = await meta.findOne({ _id: "bootstrap_v1" });
  if (done) {
    console.log("Bootstrap already completed");
    await client.close();
    return;
  }

  const users = db.collection("users");
  const factories = db.collection("factories");

  for (const u of demoUsers) {
    const passwordHash = await bcrypt.hash(u.password, 10);
    await users.updateOne(
      { email: u.email },
      {
        $setOnInsert: {
          email: u.email,
          passwordHash,
          name: u.name,
          role: u.role,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      },
      { upsert: true }
    );
  }

  for (const f of demoFactories) {
    const owner = await users.findOne({ email: f.ownerEmail });
    if (!owner) continue;
    await factories.updateOne(
      { slug: f.slug },
      {
        $setOnInsert: {
          ...f,
          ownerId: owner._id,
          verified: true,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      },
      { upsert: true }
    );
  }

  await meta.insertOne({
    _id: "bootstrap_v1",
    createdAt: new Date(),
    seededFactories: demoFactories.length
  });

  console.log("Bootstrap completed successfully");
  await client.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
