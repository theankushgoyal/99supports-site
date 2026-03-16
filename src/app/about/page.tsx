import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about 99Supports and our doorstep mobile repair services in Delhi NCR."
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About 99Supports"
        description="Your trusted mobile repair partner for doorstep service and reliable workmanship."
      />
      <Container className="py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="prose prose-slate max-w-none">
              <p>
                {siteConfig.name} has been serving customers since 2018 with a simple goal: make phone repair
                easy, transparent, and convenient. We know how essential your phone is—so we focus on quick
                turnaround, careful handling, and clear communication.
              </p>
              <p>
                We work on common repairs like screen replacement, glass replacement (where supported), and
                battery replacement. Before starting, we confirm part availability and share the best option
                for your device based on the issue.
              </p>
              <p>
                Our doorstep service is available across <strong>{siteConfig.serviceAreas.join(", ")}</strong>.
                If you’d like to book a repair, use the booking form and we’ll follow up on call/WhatsApp.
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">Address</div>
            <div className="mt-2 text-sm text-slate-600">
              {siteConfig.addressLines.map((l) => (
                <div key={l}>{l}</div>
              ))}
            </div>
            <div className="mt-6 text-sm font-semibold text-slate-900">Contact</div>
            <div className="mt-2 space-y-2 text-sm">
              <a className="block text-slate-700 hover:text-slate-900" href={`tel:${siteConfig.phone}`}>
                {siteConfig.phone}
              </a>
              <a className="block text-slate-700 hover:text-slate-900" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}

