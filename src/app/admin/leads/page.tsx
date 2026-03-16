import type { Metadata } from "next";

import Link from "next/link";

import { Container } from "@/components/Container";
import { listLeads } from "@/lib/leads";

export const metadata: Metadata = {
  title: "Leads"
};

export default async function AdminLeadsPage() {
  const leads = await safeListLeads();

  return (
    <Container className="py-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-2xl font-semibold tracking-tight text-slate-900">Leads</div>
          <div className="mt-1 text-sm text-slate-600">
            Latest submissions from Repair and Contact forms.
          </div>
        </div>
        <Link
          className="inline-flex h-10 items-center justify-center rounded-lg bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800"
          href="/admin/leads.csv"
        >
          Download CSV
        </Link>
      </div>

      {!leads.ok ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700 shadow-sm">
          <div className="font-semibold text-slate-900">Database not configured</div>
          <p className="mt-2">
            Set <code>DATABASE_URL</code> to enable lead storage and admin listing.
          </p>
          <p className="mt-2 text-xs text-slate-500">{leads.error}</p>
        </div>
      ) : (
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-[900px] w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="px-4 py-3">Created</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Device</th>
                  <th className="px-4 py-3">Issue / Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {leads.data.map((l) => (
                  <tr key={l.id} className="align-top">
                    <td className="px-4 py-3 text-xs text-slate-500">{formatDate(l.created_at)}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded-full bg-brand-50 px-2 py-1 text-xs font-semibold text-brand-800 ring-1 ring-brand-100">
                        {l.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-900">{l.name ?? "-"}</td>
                    <td className="px-4 py-3 text-slate-900">{l.phone ?? "-"}</td>
                    <td className="px-4 py-3 text-slate-900">{l.email ?? "-"}</td>
                    <td className="px-4 py-3 text-slate-900">{l.location ?? "-"}</td>
                    <td className="px-4 py-3 text-slate-900">
                      {l.brand || l.model ? `${l.brand ?? ""} ${l.model ?? ""}`.trim() : "-"}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {l.type === "repair" ? l.issue ?? "-" : l.message ?? "-"}
                      {l.notes ? <div className="mt-2 text-xs text-slate-500">Notes: {l.notes}</div> : null}
                    </td>
                  </tr>
                ))}
                {leads.data.length === 0 ? (
                  <tr>
                    <td className="px-4 py-6 text-sm text-slate-600" colSpan={8}>
                      No leads yet.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Container>
  );
}

async function safeListLeads() {
  try {
    const data = await listLeads(300);
    return { ok: true as const, data };
  } catch (e) {
    const error = e instanceof Error ? e.message : "Unknown error";
    return { ok: false as const, data: [], error };
  }
}

function formatDate(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleString();
}

