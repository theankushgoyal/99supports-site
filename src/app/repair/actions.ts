"use server";

import { z } from "zod";

import { sendLeadEmail } from "@/lib/email";
import { createLead } from "@/lib/leads";
import { siteConfig } from "@/lib/site";

const schema = z.object({
  brand: z.string().trim().min(2, "Brand is required"),
  model: z.string().trim().min(1, "Model is required"),
  name: z.string().trim().min(2, "Name is required"),
  phone: z.string().trim().min(7, "Phone is required"),
  location: z.string().trim().min(2, "Location is required"),
  issue: z.string().trim().min(3, "Issue is required"),
  notes: z.string().trim().optional().or(z.literal(""))
});

export type RepairFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

export async function submitRepair(_: RepairFormState, formData: FormData): Promise<RepairFormState> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Invalid form" };
  }

  try {
    const { id } = await createLead({
      type: "repair",
      name: parsed.data.name,
      phone: parsed.data.phone,
      location: parsed.data.location,
      brand: parsed.data.brand,
      model: parsed.data.model,
      issue: parsed.data.issue,
      notes: parsed.data.notes ? parsed.data.notes : undefined,
      meta: { source: "repair_form" }
    });

    await sendLeadEmail({
      subject: `New repair request (${siteConfig.name})`,
      html: `
        <h2>New repair request</h2>
        <p><strong>Lead ID:</strong> ${id}</p>
        <p><strong>Name:</strong> ${escapeHtml(parsed.data.name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(parsed.data.phone)}</p>
        <p><strong>Location:</strong> ${escapeHtml(parsed.data.location)}</p>
        <p><strong>Device:</strong> ${escapeHtml(parsed.data.brand)} ${escapeHtml(parsed.data.model)}</p>
        <p><strong>Issue:</strong> ${escapeHtml(parsed.data.issue)}</p>
        <p><strong>Notes:</strong><br/>${escapeHtml(parsed.data.notes ?? "-").replaceAll("\n", "<br/>")}</p>
      `
    });

    return { status: "success" };
  } catch (e) {
    const message = e instanceof Error ? e.message : "Something went wrong";
    return { status: "error", message };
  }
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

