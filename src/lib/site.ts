export const siteConfig = {
  name: "99Supports",
  domain: "www.99supports.com",
  canonicalUrl: "https://www.99supports.com",
  phone: "+918882989960",
  whatsappPhone: "+918882989960",
  email: "service@99supports.com",
  addressLines: ["10/6, Khichripur", "East Delhi, Delhi 110091"],
  serviceAreas: ["Delhi", "Noida", "Gurugram", "Ghaziabad"],
  socials: {
    whatsapp: "https://wa.me/918882989960"
  }
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/repair", label: "Book Repair" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
] as const;

export const footerLinks = {
  company: [
    { href: "/about", label: "About Us" },
    { href: "/careers", label: "Careers" },
    { href: "/partner-with-us", label: "Partner With Us" }
  ],
  help: [
    { href: "/faq", label: "FAQ" },
    { href: "/warranty-policy", label: "Warranty Policy" },
    { href: "/news-and-offers", label: "News & Offers" },
    { href: "/refer-and-earn", label: "Refer & Earn" }
  ],
  legal: [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-and-conditions", label: "Terms & Conditions" }
  ]
} as const;

