import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";

dotenv.config({ path: ".env.local" });

const dataDir = path.join(process.cwd(), "data");
const publicDir = path.join(process.cwd(), "public");

// JSON file -> MongoDB collection (matches the Mongoose model collections)
const sources = {
  universities: "universities.json",
  cities: "cities.json",
  textlabels: "text.json",
  logos: "logos.json",
  icons: "icons.json",
};

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "Uniconnect";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Uniconnect";

// The legacy JSON stores asset paths with the wrong case (e.g. /logos/california/apple.png
// for logos/California/Apple.png). Resolve each path segment case-insensitively against
// the real files in public/ so the DB holds paths that work on any server.
const canonical = (s) => s.toLowerCase().replace(/[^a-z0-9.]/g, "");

function resolvePublicPath(assetPath) {
  const segments = assetPath.replace(/^\//, "").split("/");
  let dir = publicDir;
  const resolved = [];
  for (const segment of segments) {
    const entries = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
    const hit =
      entries.find((e) => e.toLowerCase() === segment.toLowerCase()) ||
      // some paths also drop spaces/dashes (e.g. "137-Southern-Methodist-University.pdf")
      entries.find((e) => canonical(e) === canonical(segment));
    if (!hit) return null;
    resolved.push(hit);
    dir = path.join(dir, hit);
  }
  return "/" + resolved.join("/");
}

function fixAssetField(docs, field, label) {
  let missing = 0;
  for (const doc of docs) {
    if (!doc[field]) continue;
    const fixed = resolvePublicPath(doc[field]);
    if (fixed) {
      doc[field] = fixed;
    } else {
      missing += 1;
      console.warn(`    ! ${label}: no file for ${doc[field]} (${doc.name})`);
    }
  }
  if (missing) console.warn(`    ${label}: ${missing} paths left as-is (file not found)`);
}

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI is not set. Create .env.local (see .env.example).");
  process.exit(1);
}

await mongoose.connect(uri);
console.log("Connected to MongoDB");
const db = mongoose.connection.db;

for (const [collection, file] of Object.entries(sources)) {
  const raw = JSON.parse(fs.readFileSync(path.join(dataDir, file), "utf8"));
  const docs = raw.filter((d) => d && typeof d.lat === "number" && typeof d.lon === "number");
  if (collection === "logos" || collection === "icons") fixAssetField(docs, "logo", collection);
  if (collection === "universities") fixAssetField(docs, "link", collection);
  await db.collection(collection).deleteMany({});
  await db.collection(collection).insertMany(docs);
  console.log(`  ${collection}: seeded ${docs.length} documents (from ${file})`);
}

const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
await db
  .collection("users")
  .updateOne(
    { username: ADMIN_USERNAME },
    { $set: { username: ADMIN_USERNAME, passwordHash } },
    { upsert: true }
  );
console.log(`  users: admin "${ADMIN_USERNAME}" ready`);

await mongoose.disconnect();
console.log("Done.");
