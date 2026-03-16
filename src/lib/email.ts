import { Resend } from "resend";

const from = process.env.LEADS_EMAIL_FROM;
const to = process.env.LEADS_EMAIL_TO;
const apiKey = process.env.RESEND_API_KEY;

export async function sendLeadEmail({
  subject,
  html
}: {
  subject: string;
  html: string;
}) {
  if (!apiKey || !from || !to) {
    return { skipped: true as const };
  }

  const resend = new Resend(apiKey);
  await resend.emails.send({
    from,
    to,
    subject,
    html
  });
  return { skipped: false as const };
}

