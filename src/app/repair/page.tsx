import type { Metadata } from "next";

import { RepairForm } from "@/app/repair/RepairForm";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book Repair",
  description: "Book a doorstep mobile repair with 99Supports in Delhi NCR."
};

export default function RepairPage() {
  return (
    <>
      <PageHeader
        title="Book a repair"
        description="Submit your phone model and issue. We’ll confirm availability and pricing on call/WhatsApp."
      />
      <Container className="py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <RepairForm />
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">What happens next</div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-brand-600" />
                  <span>We call/WhatsApp to confirm the issue and part availability.</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-brand-600" />
                  <span>We schedule a visit and share an estimated price range.</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-brand-600" />
                  <span>Final quote is confirmed after inspection before we proceed.</span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">Need help?</div>
              <a className="mt-2 block text-sm text-brand-700 hover:text-brand-800" href={`tel:${siteConfig.phone}`}>
                Call {siteConfig.phone}
              </a>
              <a className="mt-2 block text-sm text-brand-700 hover:text-brand-800" href={siteConfig.socials.whatsapp}>
                WhatsApp us
              </a>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
