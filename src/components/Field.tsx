"use client";
import { useId, type ReactElement, cloneElement } from "react";
/** Label, control and error message, wired together for screen readers. */
export function Field({ label, hint, error, children, className = "" }: { label: string; hint?: string; error?: string; className?: string; children: ReactElement<Record<string, unknown>> }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block">{label}</label>
      {cloneElement(children, { id, className: "field", "aria-invalid": !!error, "aria-describedby": [hint && `${id}h`, error && `${id}e`].filter(Boolean).join(" ") || undefined })}
      {hint && <p id={`${id}h`} className="mt-1.5 text-base text-mist/85">{hint}</p>}
      {error && <p id={`${id}e`} className="mt-1.5 text-base text-[#f5ab9f]">{error}</p>}
    </div>
  );
}
export function focusFirstError(form: HTMLFormElement) {
  requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
}
