"use client";

import { useActionState } from "react";

import { submitContact, type ContactFormState } from "@/app/contact/actions";

const initialState: ContactFormState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initialState);

  return (
    <form action={action} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First name" name="firstName" required />
        <Field label="Last name" name="lastName" />
        <Field label="Phone" name="phone" required inputMode="tel" />
        <Field label="Email" name="email" inputMode="email" />
        <div className="sm:col-span-2">
          <Field label="Message" name="message" required textarea />
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-60"
      >
        {pending ? "Submitting…" : "Submit"}
      </button>

      {state.status === "success" ? (
        <div className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900 ring-1 ring-emerald-100">
          Thanks! We received your message and will contact you soon.
        </div>
      ) : null}

      {state.status === "error" ? (
        <div className="mt-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-900 ring-1 ring-rose-100">
          {state.message}
        </div>
      ) : null}

      <p className="mt-3 text-xs text-slate-500">
        By submitting, you agree that we may contact you about your inquiry. See our Privacy Policy for
        details.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  required,
  textarea,
  inputMode
}: {
  label: string;
  name: string;
  required?: boolean;
  textarea?: boolean;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  return (
    <label className="block">
      <div className="text-sm font-medium text-slate-900">
        {label}
        {required ? <span className="text-brand-700"> *</span> : null}
      </div>
      {textarea ? (
        <textarea
          name={name}
          required={required}
          rows={5}
          className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
        />
      ) : (
        <input
          name={name}
          required={required}
          inputMode={inputMode}
          className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
        />
      )}
    </label>
  );
}

