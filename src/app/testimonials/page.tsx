import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What customers say about 99Supports doorstep mobile repair."
};

const testimonials = [
  {
    name: "Amit S.",
    text: "Booked a screen replacement from home. The technician arrived on time and the phone looks new again."
  },
  {
    name: "Nisha K.",
    text: "Battery was draining fast. Replacement was quick and they explained the warranty clearly."
  },
  {
    name: "Rahul P.",
    text: "Good service and transparent communication on WhatsApp before the visit."
  }
];

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        title="Testimonials"
        description="We focus on careful workmanship and clear communication. Here’s what customers commonly share."
      />
      <Container className="py-12">
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <blockquote className="text-sm leading-relaxed text-slate-700">“{t.text}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-slate-900">{t.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700 shadow-sm">
          Want to share feedback? Message us on WhatsApp after your repair and we’ll add it here.
        </div>
      </Container>
    </>
  );
}

