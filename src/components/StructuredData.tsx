import Script from "next/script";

import { siteConfig } from "@/lib/site";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    url: siteConfig.canonicalUrl,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.addressLines[0],
      addressLocality: "Delhi",
      addressRegion: "Delhi",
      postalCode: "110091",
      addressCountry: "IN"
    },
    areaServed: siteConfig.serviceAreas.map((a) => ({
      "@type": "AdministrativeArea",
      name: a
    }))
  };

  return (
    <Script
      id="structured-data"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

