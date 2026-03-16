import Link from "next/link";

import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Container";
import { navLinks, siteConfig } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-sm font-semibold text-white">
            99
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-slate-900">{siteConfig.name}</div>
            <div className="text-xs text-slate-600">Doorstep mobile repair</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${siteConfig.phone}`}
            className="hidden text-sm font-medium text-slate-700 hover:text-slate-900 sm:block"
          >
            {siteConfig.phone}
          </a>
          <ButtonLink href="/repair" size="sm">
            Book repair
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}

