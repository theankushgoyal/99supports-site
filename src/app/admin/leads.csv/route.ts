import { listLeads } from "@/lib/leads";

export async function GET() {
  try {
    const leads = await listLeads(1000);
    const headers = [
      "id",
      "created_at",
      "type",
      "name",
      "phone",
      "email",
      "location",
      "brand",
      "model",
      "issue",
      "message",
      "notes"
    ];

    const lines = [headers.join(",")];
    for (const l of leads) {
      lines.push(
        headers
          .map((h) => csvValue((l as Record<string, unknown>)[h]))
          .join(",")
      );
    }

    return new Response(lines.join("\n"), {
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": "attachment; filename=\"leads.csv\""
      }
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return new Response(`DATABASE_ERROR,${csvValue(msg)}\n`, {
      status: 500,
      headers: { "content-type": "text/csv; charset=utf-8" }
    });
  }
}

function csvValue(v: unknown) {
  const s = v == null ? "" : String(v);
  const needsQuotes = /[",\n\r]/.test(s);
  const escaped = s.replaceAll('"', '""');
  return needsQuotes ? `"${escaped}"` : escaped;
}

