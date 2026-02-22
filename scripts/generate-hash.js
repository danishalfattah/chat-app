// Script to generate password hash for "password123"
// Run this with: node scripts/generate-hash.js

import { hash as _hash, compare } from "bcryptjs";

async function generateHash() {
  const password = "password123";
  const saltRounds = 10;

  console.log("Generating hash for password:", password);
  const hash = await _hash(password, saltRounds);
  console.log("Generated hash:", hash);

  // Verify the hash works
  const isValid = await compare(password, hash);
  console.log("Hash verification:", isValid ? "✓ Valid" : "✗ Invalid");

  return hash;
}

generateHash().catch(console.error);
