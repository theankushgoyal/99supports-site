import { neon } from "@neondatabase/serverless";

let _sql: ReturnType<typeof neon> | null = null;

export function sql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }
  _sql ??= neon(url);
  return _sql;
}

export async function ensureLeadsTable() {
  const db = sql();
  await db`
    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      name TEXT,
      phone TEXT,
      email TEXT,
      location TEXT,
      brand TEXT,
      model TEXT,
      issue TEXT,
      message TEXT,
      notes TEXT,
      meta JSONB,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;
  await db`CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);`;
}

