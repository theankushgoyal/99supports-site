import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Screen replacement, glass replacement, and battery replacement for popular smartphone brands. Doorstep service across Delhi NCR."
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        description={`We offer doorstep mobile repair across ${siteConfig.serviceAreas.join(
          ", "
        )}. If you’re not sure which service you need, book a repair and we’ll guide you.`}
      />
      <Container className="py-12">
        <div className="grid gap-4 md:grid-cols-3">
          <Card
            title="Screen replacement"
            points={[
              "For cracked, black, flickering, or touch-not-working displays",
              "Careful installation and basic function checks",
              "We confirm part availability before the visit"
            ]}
          />
          <Card
            title="Glass replacement"
            points={[
              "For outer-glass damage when display/touch are OK (where supported)",
              "Less waste when only glass needs replacement",
              "We’ll confirm feasibility after inspection"
            ]}
          />
          <Card
            title="Battery replacement"
            points={[
              "Fix fast drain, sudden shutdowns, and swollen batteries",
              "Battery health and charging checks after replacement",
              "Warranty details available on request"
            ]}
          />
        </div>
      </Container>
    </>
  );
}

function Card({ title, points }: { title: string; points: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="text-base font-semibold text-slate-900">{title}</div>
      <ul className="mt-3 space-y-2 text-sm text-slate-600">
        {points.map((p) => (
          <li key={p} className="flex gap-2">
            <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-brand-600" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

