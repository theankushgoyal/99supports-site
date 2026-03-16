import crypto from "node:crypto";

import { ensureLeadsTable, sql } from "@/lib/db";

export type LeadType = "repair" | "contact";

export type LeadInsert = {
  type: LeadType;
  name?: string;
  phone?: string;
  email?: string;
  location?: string;
  brand?: string;
  model?: string;
  issue?: string;
  message?: string;
  notes?: string;
  meta?: Record<string, unknown>;
};

export async function createLead(data: LeadInsert) {
  await ensureLeadsTable();
  const db = sql();
  const id = crypto.randomUUID();

  await db`
    INSERT INTO leads (id, type, name, phone, email, location, brand, model, issue, message, notes, meta)
    VALUES (
      ${id},
      ${data.type},
      ${data.name ?? null},
      ${data.phone ?? null},
      ${data.email ?? null},
      ${data.location ?? null},
      ${data.brand ?? null},
      ${data.model ?? null},
      ${data.issue ?? null},
      ${data.message ?? null},
      ${data.notes ?? null},
      ${JSON.stringify(data.meta ?? {})}::jsonb
    );
  `;

  return { id };
}

export type LeadRow = {
  id: string;
  type: LeadType;
  name: string | null;
  phone: string | null;
  email: string | null;
  location: string | null;
  brand: string | null;
  model: string | null;
  issue: string | null;
  message: string | null;
  notes: string | null;
  meta: unknown;
  created_at: string;
};

export async function listLeads(limit = 200): Promise<LeadRow[]> {
  await ensureLeadsTable();
  const db = sql();
  const rows = await db`
    SELECT id, type, name, phone, email, location, brand, model, issue, message, notes, meta, created_at
    FROM leads
    ORDER BY created_at DESC
    LIMIT ${limit};
  `;
  return rows as unknown as LeadRow[];
}

