import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const options = {};

let client;
let clientPromise;

// Prevent build-time crash if URI is missing
if (!process.env.MONGODB_URI) {
  if (process.env.NODE_ENV === 'production') {
    // In production (build time), use a dummy string to bypass validation
    console.warn("MONGODB_URI missing; using dummy for build optimization.");
  }
}

const connectionString = uri || 'mongodb://localhost:27017/dummy_db';

if (process.env.NODE_ENV === 'development') {
  if (!global._mongoClientPromise) {
    client = new MongoClient(connectionString, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(connectionString, options);
  clientPromise = client.connect();
}

const dbName = process.env.MONGODB_DB || 'wesal';

export async function getDb() {
  const client = await clientPromise;
  return client.db(dbName);
}

export default clientPromise;
