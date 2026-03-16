"use server";

import { z } from "zod";

import { sendLeadEmail } from "@/lib/email";
import { createLead } from "@/lib/leads";
import { siteConfig } from "@/lib/site";

const schema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().optional(),
  phone: z.string().trim().min(7, "Phone is required"),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  message: z.string().trim().min(5, "Message is required")
});

export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

export async function submitContact(_: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Invalid form" };
  }

  const name = [parsed.data.firstName, parsed.data.lastName].filter(Boolean).join(" ");
  const email = parsed.data.email ? parsed.data.email : undefined;

  try {
    const { id } = await createLead({
      type: "contact",
      name,
      phone: parsed.data.phone,
      email,
      message: parsed.data.message,
      meta: { source: "contact_form" }
    });

    await sendLeadEmail({
      subject: `New contact inquiry (${siteConfig.name})`,
      html: `
        <h2>New contact inquiry</h2>
        <p><strong>Lead ID:</strong> ${id}</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(parsed.data.phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email ?? "-")}</p>
        <p><strong>Message:</strong><br/>${escapeHtml(parsed.data.message).replaceAll("\n", "<br/>")}</p>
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

