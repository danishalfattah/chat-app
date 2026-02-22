import { MongoClient, Db, Collection } from "mongodb";
import { MessageDocument } from "./types";

if (!process.env.MONGODB_URI) {
  throw new Error("Please add your MongoDB URI to .env.local");
}

const uri = process.env.MONGODB_URI;
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

// Use a global variable to cache the connection in development
// This prevents creating multiple connections during hot reloading
declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (process.env.NODE_ENV === "development") {
  // In development mode, use a global variable to preserve the connection
  // across module reloads caused by HMR (Hot Module Replacement)
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production mode, create a new client for each request
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

// Export the client promise
export default clientPromise;

// Helper function to get the database
export async function getDatabase(): Promise<Db> {
  const client = await clientPromise;
  return client.db("chatapp"); // Database name
}

// Helper function to get the messages collection
export async function getMessagesCollection(): Promise<Collection<MessageDocument>> {
  const db = await getDatabase();
  return db.collection<MessageDocument>("messages");
}

// Initialize database indexes (optional but recommended)
export async function initializeDatabase() {
  try {
    const messagesCollection = await getMessagesCollection();
    
    // Create index on timestamp for faster sorting
    await messagesCollection.createIndex({ timestamp: -1 });
    
    console.log("✓ Database initialized successfully");
  } catch (error) {
    console.error("Error initializing database:", error);
  }
}
