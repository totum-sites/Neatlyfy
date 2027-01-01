import { AlertCircle, Check } from "lucide-react";

export const LABEL = "text-small font-bold text-neutral-900";
export const INPUT =
  "w-full rounded-md border bg-neutral-0 px-4 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2";

export const inputState = (invalid) =>
  invalid ? "border-danger focus:ring-danger" : "border-hairline-strong focus:ring-brand-700";

export function Optional() {
  return <span className="font-normal text-neutral-500"> (optional)</span>;
}

// role="alert" so the message is spoken the moment it appears, and the icon
// carries the meaning for anyone who cannot separate the red from the body
// text (WCAG 1.4.1: colour is never the only signal).
export function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-1.5 text-small text-danger">
      <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export function TextField({ id, label, error, hint, className = "", ...props }) {
  const described = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ");
  return (
    <div className={className}>
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        aria-invalid={error ? true : undefined}
        aria-describedby={described || undefined}
        className={`mt-2 h-[50px] ${INPUT} ${inputState(error)}`}
        {...props}
      />
      <FieldError id={`${id}-error`} message={error} />
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-caption font-normal text-neutral-600">
          {hint}
        </p>
      )}
    </div>
  );
}

// Consent box. Starts empty, and its links open in a new tab so the form is not lost.
export function ConsentBox({ id, checked, onChange, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="flex min-h-[44px] cursor-pointer items-start gap-3 text-small text-neutral-700">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          // On phones /request has a fixed bar that would cover the text and the error.
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer scroll-mb-64 accent-brand-700 md:scroll-mb-0"
        />
        <span>{children}</span>
      </label>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function PolicyLink({ to, children }) {
  return (
    <a
      href={to}
      target="_blank"
      rel="noreferrer"
      className="font-semibold text-brand-700 underline underline-offset-4"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

// Radio or checkbox group drawn as buttons. Native inputs, so arrow keys, Space
// and screen readers work without extra code.
export function ChoiceGroup({ name, label, options, value, multiple = false, onChange }) {
  const picked = multiple ? (value ?? []) : [value];
  return (
    <fieldset>
      <legend className={LABEL}>{label}</legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {options.map((option) => {
          const on = picked.includes(option);
          return (
            <label
              key={option}
              className={`relative inline-flex min-h-tap min-w-[52px] cursor-pointer items-center justify-center gap-2 rounded-md border px-4 text-[15px] transition-colors duration-fast focus-within:ring-2 focus-within:ring-brand-700 ${
                on
                  ? "border-brand-700 bg-brand-50 font-bold text-brand-900"
                  : "border-hairline-strong bg-neutral-0 text-neutral-700 hover:border-brand-700"
              }`}
            >
              <input
                type={multiple ? "checkbox" : "radio"}
                name={name}
                checked={on}
                onChange={() =>
                  onChange(multiple ? (on ? picked.filter((o) => o !== option) : [...picked, option]) : option)
                }
                className="absolute inset-0 cursor-pointer opacity-0"
              />
              {multiple && on && <Check size={16} aria-hidden="true" />}
              {option}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
