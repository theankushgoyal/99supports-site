import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Warranty Policy",
  description: "Warranty policy for repairs and parts provided by 99Supports."
};

export default function WarrantyPolicyPage() {
  return (
    <>
      <PageHeader
        title="Warranty Policy"
        description="We stand behind the quality of our workmanship and parts (terms vary by repair)."
      />
      <Container className="py-12">
        <div className="prose prose-slate max-w-none">
          <p>
            We offer a limited warranty on selected repairs and parts. Warranty duration and coverage depend
            on the repair type and the part used.
          </p>
          <h2>What’s covered</h2>
          <ul>
            <li>Defects in workmanship related to the performed repair</li>
            <li>Defects in parts used for the repair (as applicable)</li>
          </ul>
          <h2>What’s not covered</h2>
          <ul>
            <li>Accidental damage, liquid damage, or misuse after repair</li>
            <li>Unauthorized modifications or repairs by third parties</li>
            <li>Normal wear and tear</li>
            <li>Issues unrelated to the performed repair</li>
          </ul>
          <h2>How to claim</h2>
          <p>
            Contact us with your booking details and a description of the issue. We may need a brief
            inspection to verify warranty eligibility.
          </p>
        </div>
      </Container>
    </>
  );
}

