import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the 99Supports website and booking repair services."
};

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms & Conditions" description="Please read before booking a repair." />
      <Container className="py-12">
        <div className="prose prose-slate max-w-none">
          <p>
            These terms govern your use of the {siteConfig.name} website and your service bookings. By using
            this site or submitting a booking request, you agree to these terms.
          </p>
          <h2>Service confirmation</h2>
          <p>
            A booking request is not a confirmed appointment until we contact you (call/WhatsApp) to confirm
            availability, parts, and schedule.
          </p>
          <h2>Pricing</h2>
          <p>
            Prices may vary by model and part availability. We share an estimated range first, and the final
            quote is confirmed after inspection and before proceeding.
          </p>
          <h2>Data safety</h2>
          <p>
            Customers are advised to back up important data before handing over a device for repair. While we
            handle devices carefully, {siteConfig.name} is not responsible for pre-existing issues or data
            loss due to device condition.
          </p>
          <h2>Warranty</h2>
          <p>
            Warranty terms depend on repair type and part used. Please refer to the Warranty Policy page for
            details.
          </p>
          <h2>Liability</h2>
          <p>
            We are not responsible for damage caused by unauthorized modifications, liquid damage, or issues
            unrelated to the performed repair. Some devices may have underlying problems discovered during
            inspection.
          </p>
          <h2>Changes</h2>
          <p>
            We may update these terms from time to time. Continued use of the website indicates acceptance of
            updated terms.
          </p>
        </div>
      </Container>
    </>
  );
}

