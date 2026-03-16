import Link from "next/link";

import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="py-20">
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="text-3xl font-semibold tracking-tight text-slate-900">Page not found</div>
        <p className="mt-2 text-slate-600">
          The page you’re looking for doesn’t exist or may have moved.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Go home</ButtonLink>
          <Link className="inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium text-slate-700 hover:bg-slate-100" href="/contact">
            Contact us
          </Link>
        </div>
      </div>
    </Container>
  );
}

