// Script to clear all messages from MongoDB
// Run this with: node scripts/clear-messages.js
// Make sure to set MONGODB_URI in your environment or .env.local

// eslint-disable-next-line @typescript-eslint/no-require-imports
require("dotenv").config({ path: ".env.local" });
import { MongoClient } from "mongodb";

async function clearMessages() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error("❌ Error: MONGODB_URI not found in environment variables");
    process.exit(1);
  }

  const client = new MongoClient(uri);

  try {
    console.log("Connecting to MongoDB...");
    await client.connect();

    const db = client.db("chatapp");
    const collection = db.collection("messages");

    console.log("Clearing all messages...");
    const result = await collection.deleteMany({});

    console.log(`✅ Success! Cleared ${result.deletedCount} messages`);
  } catch (error) {
    console.error("❌ Error:", error.message);
  } finally {
    await client.close();
    console.log("Connection closed");
  }
}

clearMessages();
