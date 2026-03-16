import type { Metadata } from "next";

import "./globals.css";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StructuredData } from "@/components/StructuredData";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.canonicalUrl),
  title: {
    default: `${siteConfig.name} | Doorstep Mobile Repair`,
    template: `%s | ${siteConfig.name}`
  },
  description: `Trusted doorstep mobile repair in ${siteConfig.serviceAreas.join(
    ", "
  )}. Screen replacement, glass replacement, and battery replacement with quality parts and skilled technicians.`,
  alternates: {
    canonical: "./"
  },
  openGraph: {
    type: "website",
    title: `${siteConfig.name} | Doorstep Mobile Repair`,
    description: `Trusted doorstep mobile repair in ${siteConfig.serviceAreas.join(", ")}.`,
    url: siteConfig.canonicalUrl,
    siteName: siteConfig.name
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Doorstep Mobile Repair`,
    description: `Trusted doorstep mobile repair in ${siteConfig.serviceAreas.join(", ")}.`
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StructuredData />
        <div className="min-h-dvh bg-slate-50">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

