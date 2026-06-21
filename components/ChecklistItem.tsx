"use client";

import { Check } from "lucide-react";

export function ChecklistItem({
  label,
  checked,
  onChange
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="focus-within:ring-4 focus-within:ring-brand-teal/40 flex cursor-pointer items-center gap-3 rounded-lg border border-brand-navy/10 bg-white p-4 shadow-sm transition hover:border-brand-teal">
      <span
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border transition ${
          checked ? "border-brand-navy bg-brand-navy text-white" : "border-brand-navy/20 bg-brand-mist text-transparent"
        }`}
      >
        <Check className="h-5 w-5" aria-hidden="true" />
      </span>
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className={`font-bold ${checked ? "text-brand-ink/55 line-through" : "text-brand-ink"}`}>{label}</span>
    </label>
  );
}
