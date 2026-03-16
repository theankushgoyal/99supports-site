import Link from "next/link";

import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Container";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50">
        <Container className="grid gap-10 py-14 md:grid-cols-2 md:items-center md:py-20">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 ring-1 ring-brand-100">
              Trusted since 2018
              <span className="text-brand-300">•</span>
              Doorstep service
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
              Doorstep mobile repair in {siteConfig.serviceAreas.slice(0, 3).join(", ")}
            </h1>
            <p className="text-base leading-relaxed text-slate-600 md:text-lg">
              Screen replacement, glass replacement, and battery replacement by skilled technicians. We use
              quality parts and share clear warranty terms.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/repair" size="lg">
                Book repair
              </ButtonLink>
              <ButtonLink href={siteConfig.socials.whatsapp} variant="secondary" size="lg">
                WhatsApp us
              </ButtonLink>
            </div>
            <div className="text-sm text-slate-600">
              Prefer calling?{" "}
              <a className="font-medium text-slate-900 underline underline-offset-4" href={`tel:${siteConfig.phone}`}>
                {siteConfig.phone}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="grid gap-4">
              <Feature title="Fast doorstep service" desc="Schedule a pickup/visit at your location." />
              <Feature title="Quality parts" desc="We use quality parts and careful workmanship." />
              <Feature title="Clear warranty" desc="Simple warranty policy for supported repairs." />
              <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                <div className="font-semibold text-slate-900">Service areas</div>
                <div className="mt-1">{siteConfig.serviceAreas.join(", ")}</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-14">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Services</h2>
              <p className="mt-2 text-slate-600">Common repairs we do every day.</p>
            </div>
            <Link className="text-sm font-medium text-brand-700 hover:text-brand-800" href="/services">
              View all services →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <ServiceCard
              title="Screen replacement"
              desc="Cracked or dead display? We replace screens with care and proper calibration."
            />
            <ServiceCard
              title="Glass replacement"
              desc="When only the outer glass is damaged, we can replace it (where supported)."
            />
            <ServiceCard
              title="Battery replacement"
              desc="Fix fast drain, shutdowns, or swollen batteries with a fresh replacement."
            />
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <Container className="grid gap-8 py-14 md:grid-cols-2 md:items-center">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Ready to book a repair?</h2>
            <p className="text-slate-600">
              Tell us your phone model and issue. We’ll confirm availability and pricing on call/WhatsApp.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <ButtonLink href="/repair" size="lg">
              Book repair
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="secondary">
              Ask a question
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <div className="font-semibold text-slate-900">{title}</div>
      <div className="mt-1 text-sm text-slate-600">{desc}</div>
    </div>
  );
}

function ServiceCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="text-base font-semibold text-slate-900">{title}</div>
      <div className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</div>
    </div>
  );
}

