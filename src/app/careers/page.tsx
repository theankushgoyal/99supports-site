import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the 99Supports team."
};

export default function CareersPage() {
  return (
    <>
      <PageHeader
        title="Careers"
        description="We’re always looking for skilled technicians and customer support partners."
      />
      <Container className="py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <Card
            title="Mobile Repair Technician"
            desc="Experience in smartphone repairs (screen/battery/common diagnostics)."
            bullets={["Delhi NCR field visits", "Part handling and QA checks", "Professional customer communication"]}
          />
          <Card
            title="Operations / Dispatch"
            desc="Coordinate bookings, customer calls, and technician scheduling."
            bullets={["Call/WhatsApp follow-ups", "Schedule management", "Basic CRM updates"]}
          />
          <Card
            title="Partnership / Vendor"
            desc="Work with suppliers and manage part availability."
            bullets={["Sourcing & verification", "Stock tracking", "Pricing coordination"]}
          />
        </div>
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700 shadow-sm">
          To apply, email your details to{" "}
          <a className="font-medium text-brand-700 hover:text-brand-800" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>{" "}
          with subject <strong>“Job Application”</strong>.
        </div>
      </Container>
    </>
  );
}

function Card({
  title,
  desc,
  bullets
}: {
  title: string;
  desc: string;
  bullets: string[];
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="text-base font-semibold text-slate-900">{title}</div>
      <div className="mt-2 text-sm text-slate-600">{desc}</div>
      <ul className="mt-4 space-y-2 text-sm text-slate-600">
        {bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-brand-600" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

