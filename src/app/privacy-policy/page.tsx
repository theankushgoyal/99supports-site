import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for 99Supports website and lead forms."
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" description="How we collect and use your information." />
      <Container className="py-12">
        <div className="prose prose-slate max-w-none">
          <p>
            This Privacy Policy explains how {siteConfig.name} collects, uses, and protects personal
            information submitted through our website and forms.
          </p>
          <h2>Information we collect</h2>
          <ul>
            <li>Name</li>
            <li>Phone number</li>
            <li>Email address (optional on some forms)</li>
            <li>Location and repair details you provide</li>
          </ul>
          <h2>How we use information</h2>
          <ul>
            <li>To contact you about your repair request or inquiry</li>
            <li>To schedule service and provide customer support</li>
            <li>To improve our services and website experience</li>
          </ul>
          <h2>Sharing</h2>
          <p>
            We do not sell your personal information. We may share it only with service partners strictly as
            needed to fulfill your request (for example, dispatching a technician), and only with
            appropriate safeguards.
          </p>
          <h2>Data retention</h2>
          <p>
            We retain leads and service records for as long as necessary for operational and support
            purposes, and to meet legal or accounting requirements.
          </p>
          <h2>Contact</h2>
          <p>
            For questions or deletion requests, contact us at{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </div>
      </Container>
    </>
  );
}

