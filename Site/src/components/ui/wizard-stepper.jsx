import { Check } from "lucide-react";

// Compact horizontal stepper: icon per step, a check once it's behind you, and
// a connector that fills in as you advance.
//
// This exists for the narrow layout. On desktop the wizard already shows a
// labelled vertical rail in the ink panel, but below `md` that rail is hidden
// and the only progress cue used to be the "Step 3 of 5" text — so on a phone
// you couldn't see how far you'd come or what was left. `steps` entries are
// `{ key, label, Icon }`; `currentStep` is 1-based.
export function WizardStepper({ steps, currentStep, className = "" }) {
  return (
    <ol className={`flex items-center ${className}`} aria-label="Progress">
      {steps.map((step, index) => {
        const number = index + 1;
        const state = number < currentStep ? "done" : number === currentStep ? "current" : "pending";
        const Icon = step.Icon;
        const isLast = index === steps.length - 1;

        return (
          <li key={step.key} className={`flex items-center ${isLast ? "" : "flex-1"}`}>
            <span
              aria-current={state === "current" ? "step" : undefined}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-base ${
                state === "done"
                  ? "bg-neutral-900 text-neutral-0"
                  : state === "current"
                    ? "bg-neutral-900 text-neutral-0 ring-4 ring-brand-100"
                    : "bg-neutral-100 text-neutral-500"
              }`}
            >
              {state === "done" ? <Check size={16} /> : <Icon size={16} />}
              <span className="sr-only">
                {step.label}
                {state === "done" ? " (completed)" : ""}
              </span>
            </span>

            {!isLast && (
              <span aria-hidden="true" className="mx-1.5 h-0.5 flex-1 rounded-full bg-neutral-200">
                <span
                  className={`block h-full rounded-full bg-neutral-900 transition-all duration-base ${
                    number < currentStep ? "w-full" : "w-0"
                  }`}
                />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export default WizardStepper;
