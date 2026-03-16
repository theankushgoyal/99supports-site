import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refer & Earn",
  description: "Refer customers to 99Supports and earn rewards."
};

export default function ReferAndEarnPage() {
  return (
    <>
      <PageHeader
        title="Refer & Earn"
        description="Refer a friend or customer for mobile repair and earn rewards after successful service."
      />
      <Container className="py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <Step n={1} title="Share our contact" desc={`Share ${siteConfig.phone} or the booking link.`} />
          <Step n={2} title="We confirm booking" desc="We track the referral by phone number and service details." />
          <Step n={3} title="You earn" desc="After service completion, we confirm reward eligibility and payout." />
        </div>
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700 shadow-sm">
          To register as a referrer, email{" "}
          <a className="font-medium text-brand-700 hover:text-brand-800" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>{" "}
          with subject <strong>“Referral Program”</strong> and your phone number.
        </div>
      </Container>
    </>
  );
}

function Step({ n, title, desc }: { n: number; title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-sm font-semibold text-white">
        {n}
      </div>
      <div className="mt-4 text-base font-semibold text-slate-900">{title}</div>
      <div className="mt-2 text-sm text-slate-600">{desc}</div>
    </div>
  );
}

