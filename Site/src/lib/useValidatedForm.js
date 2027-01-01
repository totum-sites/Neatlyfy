import { useState } from "react";

// Form state for the short forms. The submit button is never disabled: pressing
// it shows what is missing and focuses the first field to fix. Each validator
// key is a field name, and the input's id is `${idPrefix}-${field}`.
export function useValidatedForm({ initial, validators, idPrefix }) {
  const [form, setForm] = useState(initial);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (patch) => setForm((f) => ({ ...f, ...patch }));
  const errorOf = (field) => (touched[field] ? validators[field](form) : null);

  // Props for TextField.
  const field = (name) => ({
    id: `${idPrefix}-${name}`,
    value: form[name],
    onChange: (event) => update({ [name]: event.target.value }),
    onBlur: () => form[name] && setTouched((t) => ({ ...t, [name]: true })),
    error: errorOf(name),
  });

  function handleSubmit(event) {
    event.preventDefault();
    const names = Object.keys(validators);
    const firstInvalid = names.find((name) => validators[name](form));
    if (!firstInvalid) {
      setSubmitted(true);
      return;
    }
    setTouched(Object.fromEntries(names.map((name) => [name, true])));
    document.getElementById(`${idPrefix}-${firstInvalid}`)?.focus();
  }

  function reset() {
    setForm(initial);
    setTouched({});
    setSubmitted(false);
  }

  return { form, update, errorOf, field, submitted, handleSubmit, reset };
}
