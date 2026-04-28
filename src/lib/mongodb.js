import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

let clientPromise = null;

if (uri) {
  if (!global._mongoClientPromise) {
    const client = new MongoClient(uri);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  console.warn("[mongodb.js] MONGODB_URI not set; client not initialized.");
}

export default clientPromise;
