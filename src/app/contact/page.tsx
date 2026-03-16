import type { Metadata } from "next";

import { ContactForm } from "@/app/contact/ContactForm";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact 99Supports for doorstep mobile repair in Delhi NCR."
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        description="Ask a question or share your repair details. We reply on call/WhatsApp as soon as possible."
      />
      <Container className="py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <ContactForm />
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">Call</div>
              <a className="mt-2 block text-sm text-brand-700 hover:text-brand-800" href={`tel:${siteConfig.phone}`}>
                {siteConfig.phone}
              </a>
              <div className="mt-4 text-sm font-semibold text-slate-900">Email</div>
              <a className="mt-2 block text-sm text-brand-700 hover:text-brand-800" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">Address</div>
              <div className="mt-2 text-sm text-slate-600">
                {siteConfig.addressLines.map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
