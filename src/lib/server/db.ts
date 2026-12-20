import { MongoClient, type Db } from "mongodb";

// One MongoDB connection per server instance, reused across requests.
// Every feature that needs the database turns itself off when MONGODB_URI is unset,
// so the site still builds and runs without it.

const g = globalThis as unknown as { _dwMongo?: Promise<MongoClient>; _dwIndexes?: Promise<void> };

/**
 * The connection string: MONGODB_URI, or DB_URL with DB_PASSWORD filled in where Atlas
 * leaves "<db_password>" (or after "user@" when the string has no password).
 */
export function mongoUri(): string {
  const uri = (process.env.MONGODB_URI || process.env.DB_URL || "").trim();
  const pw = process.env.DB_PASSWORD;
  if (!uri || !pw) return uri;
  const enc = encodeURIComponent(pw);
  if (/<(db_)?password>/i.test(uri)) return uri.replace(/<(db_)?password>/gi, enc);
  // mongodb+srv://user@host → mongodb+srv://user:password@host
  return uri.replace(/^(mongodb(?:\+srv)?:\/\/)([^:@/]+)@/, (_m, scheme, user) => `${scheme}${user}:${enc}@`);
}

export function dbConfigured(): boolean {
  return Boolean(mongoUri());
}

export async function getDb(): Promise<Db | null> {
  const uri = mongoUri();
  if (!uri) return null;
  if (!g._dwMongo) {
    const client = new MongoClient(uri, { maxPoolSize: 5, serverSelectionTimeoutMS: 5000, appName: "dotwisee" });
    g._dwMongo = client.connect().catch((e) => {
      g._dwMongo = undefined;
      throw e;
    });
  }
  const db = (await g._dwMongo).db(process.env.MONGODB_DB || "dotwisee");
  if (!g._dwIndexes) g._dwIndexes = ensureIndexes(db).catch(() => { g._dwIndexes = undefined; });
  await g._dwIndexes;
  return db;
}

async function ensureIndexes(db: Db) {
  await Promise.all([
    db.collection("views").createIndex({ day: 1, slug: 1 }),
    db.collection("views").createIndex({ ts: 1 }),
    db.collection("events").createIndex({ day: 1, name: 1 }),
    // One like per reader per post per day; the guard expires after two days.
    db.collection("likeGuards").createIndex({ ts: 1 }, { expireAfterSeconds: 2 * 86400 }),
    db.collection("subscribers").createIndex({ email: 1 }, { unique: true }),
    db.collection("subscribers").createIndex({ token: 1 }, { unique: true }),
    db.collection("subscribers").createIndex({ status: 1 }),
  ]);
}

/** Collections and their documents. */
export type ViewDoc = {
  _id: string; // random id made by the browser for this page view
  ts: Date;
  day: string; // YYYY-MM-DD (UTC)
  path: string;
  slug: string | null; // post slug when the page is a post
  visitor: string; // daily-rotating hash, cannot be traced back to a person
  ref: string | null; // referring site's host
  utm: string | null; // utm_source, if any
  country: string | null;
  device: "mobile" | "tablet" | "desktop";
  activeMs: number; // time the tab was visible and in use
  scroll: number; // furthest scroll, 0–100
};

export type EventDoc = { ts: Date; day: string; name: string; slug: string | null; detail?: string; visitor: string };

export type SubscriberDoc = {
  email: string;
  status: "pending" | "confirmed" | "unsubscribed";
  token: string; // used in confirm and unsubscribe links
  createdAt: Date;
  confirmedAt?: Date;
  unsubscribedAt?: Date;
  source: string | null; // page they subscribed from
  country: string | null;
  confirmSentAt?: Date;
};
