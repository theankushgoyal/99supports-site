import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Partner With Us",
  description: "Partner with 99Supports for repair services, parts supply, or referrals."
};

export default function PartnerWithUsPage() {
  return (
    <>
      <PageHeader
        title="Partner With Us"
        description="We collaborate with vendors, technicians, and local businesses across Delhi NCR."
      />
      <Container className="py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <Card
            title="Technician partners"
            desc="Join our network for scheduled service visits."
          />
          <Card
            title="Parts & suppliers"
            desc="Supply verified parts with consistent availability."
          />
          <Card
            title="Business referrals"
            desc="Refer customers and earn with simple tracking."
          />
        </div>
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700 shadow-sm">
          To start a partnership, email{" "}
          <a className="font-medium text-brand-700 hover:text-brand-800" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>{" "}
          with subject <strong>“Partnership”</strong> and include your city, role, and phone number.
        </div>
      </Container>
    </>
  );
}

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="text-base font-semibold text-slate-900">{title}</div>
      <div className="mt-2 text-sm text-slate-600">{desc}</div>
    </div>
  );
}

