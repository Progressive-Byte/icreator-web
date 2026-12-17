/**
 * Copies every collection (documents and indexes) from the local MongoDB database to another
 * database, e.g. an online MongoDB Atlas cluster.
 *
 *   PowerShell: $env:DEST_MONGODB_URI="mongodb+srv://..."; npm run db:copy
 *   bash:       DEST_MONGODB_URI="mongodb+srv://..." npm run db:copy
 *
 * Options:
 *   --dest <uri>   target connection string (overrides DEST_MONGODB_URI)
 *   --drop         delete existing documents in each target collection before copying
 *   --dry-run      print what would be copied without writing
 */
import { MongoClient, type Collection, type Document, type IndexDescription } from "mongodb";
import { config } from "dotenv";

config({ quiet: true });

const sourceUri = process.env.SOURCE_MONGODB_URI ?? process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017";
const dbName = process.env.MONGODB_DB ?? "icreator";

function arg(name: string) {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

const hasFlag = (name: string) => process.argv.includes(`--${name}`);

const destUri = arg("dest") ?? process.env.DEST_MONGODB_URI;
const drop = hasFlag("drop");
const dryRun = hasFlag("dry-run");

if (!destUri) {
  console.error("Missing target connection string. Set DEST_MONGODB_URI or pass --dest <uri>.");
  process.exit(1);
}

if (destUri.replace(/\/$/, "") === sourceUri.replace(/\/$/, "")) {
  console.error("Source and destination URIs are the same; refusing to copy.");
  process.exit(1);
}

function indexOptions(index: IndexDescription) {
  // listIndexes() also returns the index format version `v`, which createIndex must not receive.
  const { key, name, v: _version, ...options } = index as IndexDescription & { v?: number };
  return { key, name: name ?? `${Object.keys(key).join("_")}_1`, options };
}

async function copyCollection(source: Collection<Document>, target: Collection<Document>) {
  const count = await source.countDocuments();
  console.log(`  ${source.collectionName}: ${count} document(s)`);

  if (dryRun) return;

  if (drop) {
    await target.deleteMany({});
  }

  let indexes: IndexDescription[] = [];
  try {
    indexes = await source.listIndexes().toArray();
  } catch {
    indexes = [];
  }

  for (const index of indexes) {
    if (index.name === "_id_") continue;
    const { key, name, options } = indexOptions(index);
    await target.createIndex(key, { ...options, name });
  }

  const batchSize = 500;
  let copied = 0;
  const cursor = source.find({});

  while (await cursor.hasNext()) {
    const batch: Document[] = [];
    while (batch.length < batchSize && (await cursor.hasNext())) {
      const doc = await cursor.next();
      if (doc) batch.push(doc);
    }
    if (batch.length === 0) continue;

    await target.bulkWrite(
      batch.map((doc) => ({
        replaceOne: { filter: { _id: doc._id }, replacement: doc, upsert: true },
      })),
      { ordered: false },
    );
    copied += batch.length;
  }

  console.log(`  ${source.collectionName}: copied ${copied} document(s), ${indexes.length - 1} index(es)`);
}

async function main() {
  const sourceClient = new MongoClient(sourceUri);
  const destClient = new MongoClient(destUri!);

  try {
    await sourceClient.connect();
    await destClient.connect();

    console.log(`Source: ${sourceUri.replace(/\/\/[^@]+@/, "//***@")} (db: ${dbName})`);
    console.log(`Target: ${destUri!.replace(/\/\/[^@]+@/, "//***@")} (db: ${dbName})`);
    if (dryRun) console.log("Dry run: no changes will be written.");

    const sourceDb = sourceClient.db(dbName);
    const destDb = destClient.db(dbName);
    const names = (await sourceDb.listCollections().toArray()).map((item) => item.name).sort();

    for (const name of names) {
      await copyCollection(sourceDb.collection(name), destDb.collection(name));
    }

    console.log(`Done. Copied ${names.length} collection(s) to ${dbName}.`);
  } finally {
    await sourceClient.close();
    await destClient.close();
  }
}

main().catch((error) => {
  console.error("Copy failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
