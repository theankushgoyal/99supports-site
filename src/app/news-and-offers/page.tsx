import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "News & Offers",
  description: "Latest updates and service offers from 99Supports."
};

const posts = [
  {
    title: "Doorstep service across Delhi NCR",
    date: "2026-03-16",
    text: "We provide doorstep repair support across key Delhi NCR locations. Book a repair to confirm service availability for your area."
  }
];

export default function NewsAndOffersPage() {
  return (
    <>
      <PageHeader title="News & Offers" description="Updates from 99Supports." />
      <Container className="py-12">
        <div className="grid gap-4">
          {posts.map((p) => (
            <article key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-base font-semibold text-slate-900">{p.title}</div>
              <div className="mt-1 text-xs text-slate-500">{p.date}</div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </>
  );
}

