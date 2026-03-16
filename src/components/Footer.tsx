import Link from "next/link";

import { Container } from "@/components/Container";
import { footerLinks, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="grid gap-10 py-12 md:grid-cols-4">
        <div className="space-y-3">
          <div className="text-sm font-semibold text-slate-900">{siteConfig.name}</div>
          <div className="text-sm text-slate-600">
            Doorstep mobile repair in {siteConfig.serviceAreas.join(", ")}.
          </div>
          <div className="space-y-1 text-sm">
            <a className="block text-slate-700 hover:text-slate-900" href={`tel:${siteConfig.phone}`}>
              {siteConfig.phone}
            </a>
            <a className="block text-slate-700 hover:text-slate-900" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
          </div>
        </div>

        <FooterColumn title="Company" links={footerLinks.company} />
        <FooterColumn title="Help" links={footerLinks.help} />
        <FooterColumn title="Legal" links={footerLinks.legal} />
      </Container>

      <div className="border-t border-slate-200">
        <Container className="flex flex-col gap-3 py-6 text-xs text-slate-600 md:flex-row md:items-center md:justify-between">
          <div>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </div>
          <div className="max-w-3xl">
            Note: All product images, names, and logos are property of their respective brands.
            {` ${siteConfig.name}`} is a third-party repair company and is not affiliated with Apple Inc or any
            other brand listed on this website.
          </div>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links
}: {
  title: string;
  links: ReadonlyArray<{ href: string; label: string }>;
}) {
  return (
    <div className="space-y-3">
      <div className="text-sm font-semibold text-slate-900">{title}</div>
      <ul className="space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link className="text-slate-700 hover:text-slate-900" href={l.href}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

