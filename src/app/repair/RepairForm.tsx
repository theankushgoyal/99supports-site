"use client";

import { useActionState } from "react";

import { submitRepair, type RepairFormState } from "@/app/repair/actions";
import { siteConfig } from "@/lib/site";

const initialState: RepairFormState = { status: "idle" };

export function RepairForm() {
  const [state, action, pending] = useActionState(submitRepair, initialState);

  return (
    <form action={action} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Brand" name="brand" required placeholder="e.g., Apple, Samsung, OnePlus" />
        <Field label="Model" name="model" required placeholder="e.g., iPhone 13, Galaxy S21" />
        <Field label="Your name" name="name" required />
        <Field label="Phone number" name="phone" required inputMode="tel" placeholder="e.g., 98xxxxxx12" />
        <SelectField label="Location" name="location" required options={siteConfig.serviceAreas} />
        <Field label="Issue" name="issue" required placeholder="e.g., screen cracked, battery draining" />
        <div className="sm:col-span-2">
          <Field label="Notes (optional)" name="notes" textarea placeholder="Any extra details…" />
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-60"
      >
        {pending ? "Submitting…" : "Submit request"}
      </button>

      {state.status === "success" ? (
        <div className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900 ring-1 ring-emerald-100">
          Thanks! We received your request and will contact you soon.
        </div>
      ) : null}

      {state.status === "error" ? (
        <div className="mt-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-900 ring-1 ring-rose-100">
          {state.message}
        </div>
      ) : null}

      <p className="mt-3 text-xs text-slate-500">
        By submitting, you agree that we may contact you about this request. See our Privacy Policy for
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
  inputMode,
  placeholder
}: {
  label: string;
  name: string;
  required?: boolean;
  textarea?: boolean;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  placeholder?: string;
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
          rows={4}
          placeholder={placeholder}
          className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
        />
      ) : (
        <input
          name={name}
          required={required}
          inputMode={inputMode}
          placeholder={placeholder}
          className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
        />
      )}
    </label>
  );
}

function SelectField({
  label,
  name,
  required,
  options
}: {
  label: string;
  name: string;
  required?: boolean;
  options: readonly string[];
}) {
  return (
    <label className="block">
      <div className="text-sm font-medium text-slate-900">
        {label}
        {required ? <span className="text-brand-700"> *</span> : null}
      </div>
      <select
        name={name}
        required={required}
        className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
        defaultValue=""
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

