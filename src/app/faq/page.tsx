import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about doorstep mobile repair and booking with 99Supports."
};

const faqs = [
  {
    q: "How does doorstep repair work?",
    a: "You submit a repair request with your phone model and issue. We confirm availability and schedule a visit. The technician inspects the device, shares the final quote, and proceeds with repair after your approval."
  },
  {
    q: "Do you share the price before the visit?",
    a: "We share an estimated price range based on model/issue, then confirm the final quote after inspection and part availability confirmation."
  },
  {
    q: "What areas do you cover?",
    a: "We provide doorstep service across Delhi NCR. You can choose your location while booking."
  },
  {
    q: "Do you offer a warranty?",
    a: "Yes. Warranty depends on the repair type and part used. Please refer to the Warranty Policy page for details."
  },
  {
    q: "How long does a repair take?",
    a: "Most common repairs are completed within the visit time window, depending on device condition and part availability."
  }
];

export default function FaqPage() {
  return (
    <>
      <PageHeader title="FAQ" description="Quick answers to common questions." />
      <Container className="py-12">
        <div className="space-y-4">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <summary className="cursor-pointer text-sm font-semibold text-slate-900">{f.q}</summary>
              <div className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</div>
            </details>
          ))}
        </div>
      </Container>
    </>
  );
}

