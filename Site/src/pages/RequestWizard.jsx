import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  Check,
  CalendarClock,
  CalendarRange,
  CalendarDays,
  Clock,
  MapPin,
  ImagePlus,
  X,
  Info,
  MessageCircle,
  User,
  Sparkles,
  ClipboardCheck,
  AlertCircle,
  ListChecks,
} from "lucide-react";
import Button from "../components/shared/Button";
import Card from "../components/shared/Card";
import Seo from "../components/shared/Seo";
import { WizardStepper } from "../components/ui/wizard-stepper";
import { categories } from "../data/categories";
import { cleaningServices } from "../data/cleaningServices";
import { getCategoryIcon, getCleaningServiceIcon } from "../lib/icons";
import * as storage from "../lib/localStorage";
import { openTawkChat } from "../lib/tawk";
import { market } from "../data/market";
import { formatDate } from "../lib/format";
import { todayLocalIso } from "../lib/date";
import { FIELD_VALIDATORS, STEP_FIELDS } from "../lib/requestValidators";
import { MAX_PHOTOS, clampStep, clearDraft, initialDraft, readDraft, writeDraft } from "../lib/requestDraft";

// This wizard is demand-side only (no backend), so "location" just needs to
// feed an honest summary on /client; it never geocodes or validates a real
// address.
const NEIGHBORHOODS = market.neighborhoods;

const TIMING_OPTIONS = [
  { id: "this-week", label: "This week", desc: "I need this handled in the next few days.", Icon: CalendarClock },
  { id: "this-month", label: "This month", desc: "No rush, but within the next few weeks.", Icon: CalendarRange },
  { id: "specific-date", label: "Pick a date", desc: "I have a specific day in mind.", Icon: CalendarDays },
  { id: "flexible", label: "I'm flexible", desc: "Whenever a good pro is available.", Icon: Clock },
];

// Escolher a AREA e descrever o TRABALHO sao duas decisoes diferentes e
// estavam empilhadas no mesmo passo: a pessoa escolhia "Cleaning" e, na mesma
// tela, ja tinha de marcar quais dos 14 servicos queria e escrever a descricao.
// Separados, cada passo faz uma pergunta so.
const STEPS = [
  { key: "contact", label: "Contact", Icon: User },
  { key: "service", label: "Service", Icon: Sparkles },
  { key: "scope", label: "Job details", Icon: ListChecks },
  { key: "location", label: "Location", Icon: MapPin },
  { key: "timing", label: "Timing", Icon: CalendarClock },
  { key: "review", label: "Review", Icon: ClipboardCheck },
];

// Steps slide in from the side you came from. Deliberately a short offset
// rather than a full-width translate: the panel isn't a clipping viewport, so
// animating across 100% would push a horizontal scrollbar onto the page mid
// transition. 280ms matches the `duration-base` design token.
//
// Enter-only, in CSS (see .wizard-step-* in index.css). Two reasons it isn't
// framer-motion like the nav: a JS animation parks the element on opacity 0
// until the frameloop runs, so anything that stalls rAF leaves the step
// invisible — and the global prefers-reduced-motion rule in index.css only
// reaches CSS animations. Remounting on `key={step}` is what replays it.

// Where to send focus when a field fails. Steps 2 and 5 are choice grids with
// no single input to focus, so they get an inline message instead.
const FIELD_FOCUS_ID = {
  name: "contact-name",
  phone: "contact-phone",
  address: "address",
  neighborhood: "neighborhood",
  date: "request-date",
};

const inputStateClasses = (invalid) =>
  invalid
    ? "border-danger focus:ring-danger"
    : "border-hairline-strong focus:ring-brand-700";

// role="alert" so the message is spoken the moment it appears, and the icon
// carries the meaning for anyone who cannot separate the red from the body
// text (WCAG 1.4.1: colour is never the only signal).
function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-1.5 text-small text-danger">
      <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

// /request — composition-map.md "3 · Request wizard". No Navbar/Footer (see
// App.jsx): the diptych ink panel is this page's own chrome. Fully local
// state, no backend — on submit, contact info goes to
// localStorage["neatlyfy:contact"] and the request goes to
// localStorage["neatlyfy:request"] (see src/lib/localStorage.js), purely so
// /client can render an honest "your request" summary. Nothing is sent over
// the network.
//
// ?category=cleaning (linked from /categories/cleaning) PRE-SELECIONA a
// categoria no passo Service — nao pula mais o passo. Enquanto area e detalhes
// eram uma tela so, pular evitava uma pergunta redundante; separados, pular
// deixaria o passo sem conteudo.
export default function RequestWizard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  // Read once on arrival. ?category= only PRE-SELECTS: the grid stays visible so
  // the choice can still be changed, and an inactive category is ignored.
  const [initial] = useState(() =>
    initialDraft({
      params: searchParams,
      draft: readDraft(),
      contact: storage.get("contact"),
      request: storage.get("request"),
    })
  );
  const [form, setForm] = useState(initial.form);
  const [photos, setPhotos] = useState(initial.photos);
  const [touched, setTouched] = useState({});
  const [sentForm, setSentForm] = useState(null);

  // The step lives in ?step= so the browser's Back and Forward move through it.
  const step = searchParams.get("edit") === "1" ? 1 : clampStep(searchParams.get("step"), form);
  // The confirmation has its own history entry, so Back returns to the review.
  const submitted = location.state?.submitted === true && sentForm === form;

  const [nav, setNav] = useState({ step, direction: 1 });
  if (nav.step !== step) setNav({ step, direction: step > nav.step ? 1 : -1 });
  const { direction } = nav;

  function goToStep(target, options) {
    const next = new URLSearchParams(searchParams);
    next.set("step", String(target));
    setSearchParams(next, options);
  }

  // ?edit= and ?q= are used up on arrival, so a reload keeps later edits instead
  // of applying them again. A step the form can't reach yet is corrected too.
  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    if (next.get("edit") === "1") next.delete("step");
    next.delete("edit");
    next.delete("q");
    if (next.has("step")) next.set("step", String(step));
    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: true, state: location.state });
    }
  }, [searchParams, setSearchParams, location.state, step]);

  useEffect(() => {
    if (submitted) clearDraft();
    else writeDraft({ ...form, photos });
  }, [form, photos, submitted]);

  const stepRef = useRef(null);
  const skipFocus = useRef(true);

  // Move focus to the new step so keyboard and screen reader users land on the
  // fresh content instead of on a button that no longer exists. Skipped on the
  // first render so arriving at /request doesn't yank focus out of the page.
  useEffect(() => {
    if (skipFocus.current) {
      skipFocus.current = false;
      return;
    }
    stepRef.current?.focus();
  }, [step, submitted]);

  const stepAnimationClass = direction >= 0 ? "wizard-step-forward" : "wizard-step-back";

  const update = (patch) => setForm((f) => ({ ...f, ...patch }));

  const errorFor = (field) => FIELD_VALIDATORS[field](form);
  // An error only surfaces once the user has left the field or pressed
  // Continue, so the form never scolds someone mid-typing.
  const visibleError = (field) => (touched[field] ? errorFor(field) : null);
  const markTouched = (field) => setTouched((t) => ({ ...t, [field]: true }));

  const toggleService = (slug) =>
    setForm((f) => ({
      ...f,
      serviceSlugs: f.serviceSlugs.includes(slug)
        ? f.serviceSlugs.filter((s) => s !== slug)
        : [...f.serviceSlugs, slug],
    }));

  // Returns the fields on this step that are currently invalid, in the order
  // they appear on screen.
  const failingFields = (targetStep) => STEP_FIELDS[targetStep].filter((field) => errorFor(field));

  // "Continue" is never disabled. A disabled button with no explanation is a
  // dead end: it cannot be focused, announces nothing, and gives the user no
  // way to find out what is missing. Pressing it now reveals the errors and
  // jumps to the first one instead.
  function goNext() {
    const failing = failingFields(step);
    if (failing.length > 0) {
      setTouched((t) => ({
        ...t,
        ...Object.fromEntries(STEP_FIELDS[step].map((field) => [field, true])),
      }));
      const focusId = FIELD_FOCUS_ID[failing[0]];
      if (focusId) document.getElementById(focusId)?.focus();
      return;
    }

    if (step === 1) {
      // Saved as soon as Contact is confirmed, not deferred to final submit,
      // so /client can greet a visitor by name even if they abandon the
      // wizard before finishing.
      storage.set("contact", { name: form.name.trim(), phone: form.phone.trim() });
    }
    if (step < STEPS.length) goToStep(step + 1, { state: { previousStep: step } });
  }
  function goBack() {
    if (step <= 1) return;
    // Pop the entry when the one below is the previous step, so Back and
    // Continue don't pile up duplicates. A deep link has nothing below it.
    if (location.state?.previousStep === step - 1) navigate(-1);
    else goToStep(step - 1, { replace: true });
  }

  function handleSubmit() {
    // Re-check every step, not just this one. Reaching the review screen is
    // not proof the earlier answers are still valid, and the confirmation must
    // never show for a category that has no pros behind it.
    const brokenStep = Object.keys(STEP_FIELDS)
      .map(Number)
      .find((s) => failingFields(s).length > 0);
    if (brokenStep) {
      setTouched((t) => ({
        ...t,
        ...Object.fromEntries(STEP_FIELDS[brokenStep].map((field) => [field, true])),
      }));
      goToStep(brokenStep, { replace: true });
      return;
    }

    const category = categories.find((c) => c.slug === form.categorySlug);
    const selectedServices = cleaningServices.filter((s) => form.serviceSlugs.includes(s.slug));
    const timing = TIMING_OPTIONS.find((t) => t.id === form.timing);

    storage.set("request", {
      categorySlug: form.categorySlug,
      categoryName: category?.name,
      serviceSlugs: form.serviceSlugs,
      serviceNames: selectedServices.map((s) => s.name),
      jobDescription: form.jobDescription,
      address: form.address,
      neighborhood: form.neighborhood,
      accessNotes: form.accessNotes,
      timing: form.timing,
      // /pros and /client print this as is.
      timingLabel: form.timing === "specific-date" ? formatDate(form.date) : timing?.label,
      date: form.date,
      notes: form.notes,
      submittedAt: new Date().toISOString(),
    });
    setSentForm(form);
    goToStep(STEPS.length, { state: { submitted: true } });
  }

  function handlePhotoChange(event) {
    const files = Array.from(event.target.files || []);
    setPhotos((prev) => [...prev, ...files.map((f) => f.name)].slice(0, MAX_PHOTOS));
    event.target.value = "";
  }

  const category = categories.find((c) => c.slug === form.categorySlug);
  const selectedServices = cleaningServices.filter((s) => form.serviceSlugs.includes(s.slug));
  const timing = TIMING_OPTIONS.find((t) => t.id === form.timing);

  const serviceList = selectedServices.map((s) => s.name).join(", ");

  const railValues = {
    contact: form.name || null,
    service: category ? category.name : null,
    scope: selectedServices.length
      ? `${selectedServices.length} service${selectedServices.length > 1 ? "s" : ""}`
      : form.jobDescription.trim()
        ? "Described"
        : null,
    location: form.neighborhood ? `${form.neighborhood}, FL` : null,
    timing: form.timing === "specific-date" && form.date ? formatDate(form.date) : (timing?.label ?? null),
    review: null,
  };

  return (
    // min-h-screen, not min-h-[600px]. Capping the diptych at 600px left the
    // ink panel floating as a band with 300px of bare background under it on a
    // 900px viewport (480px at 1080p) and broke the full-bleed composition.
    // Scrolling belongs to the paper panel below, not to this wrapper.
    <div className="flex min-h-screen flex-col md:flex-row">
      <Seo
        title="Request a service"
        description="Try the Neatlyfy request flow. This is a prototype, nothing is sent."
        path="/request"
        noindex
      />

      {/* Ink panel — collapses to an 88px top strip below md per responsive-spec.yaml */}
      <aside className="relative flex h-[88px] shrink-0 items-center justify-center overflow-hidden bg-neutral-900 px-6 md:h-auto md:w-[34%] md:flex-col md:items-start md:justify-between md:px-10 md:py-10 lg:w-[38%]">
        <Link to="/" className="md:mb-10">
          <img src="/brand/neatlyfy-logo-inverse.svg" alt="Neatlyfy" className="h-7 w-auto md:h-8" />
        </Link>

        <ol className="hidden md:mt-12 md:flex md:flex-col md:gap-6">
          {STEPS.map((s, i) => {
            const num = i + 1;
            const state = num < step || submitted ? "done" : num === step ? "current" : "pending";
            const StepIcon = s.Icon;
            return (
              <li key={s.key} className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-base ${
                    state === "done"
                      ? "border-brand-400 bg-brand-400 text-neutral-900"
                      : state === "current"
                        ? "border-brand-400 text-brand-400"
                        : "border-neutral-700 text-muted-inverse"
                  }`}
                >
                  {state === "done" ? <Check size={16} /> : <StepIcon size={16} />}
                </span>
                <div>
                  <p className={`text-body font-medium ${state === "pending" ? "text-muted-inverse" : "text-neutral-0"}`}>
                    {s.label}
                  </p>
                  {railValues[s.key] && <p className="mt-0.5 text-small text-muted-inverse">{railValues[s.key]}</p>}
                </div>
              </li>
            );
          })}
        </ol>

        <p className="hidden text-caption text-muted-inverse md:mt-auto md:block">Takes about 90 seconds</p>
      </aside>

      {/* Paper panel */}
      <main className="flex flex-1 flex-col overflow-y-auto bg-neutral-25">
        <div className="mx-auto flex w-full max-w-[640px] flex-1 flex-col px-6 py-8 pb-28 md:px-10 md:py-14 md:pb-14">
          {/* Announced on every step change. The only other aria-live region on
              the page belongs to the toast host, so without this a screen
              reader user hears nothing when the form advances. */}
          <p aria-live="polite" className="sr-only">
            {submitted
              ? "End of the demo. Your request was not sent."
              : `Step ${step} of ${STEPS.length}: ${STEPS[step - 1].label}`}
          </p>

          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={openTawkChat}
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-hairline-strong px-4 text-caption font-semibold text-neutral-700 transition-colors duration-fast hover:border-brand-400 hover:text-neutral-900"
            >
              <MessageCircle size={14} />
              Talk to a Specialist
            </button>
          </div>

          {!submitted && (
            <>
              {/* Below md the ink panel's labelled rail is hidden, so the
                  icon stepper is the only way to see where you are. */}
              <div className="mt-5 md:hidden">
                <WizardStepper steps={STEPS} currentStep={step} />
                <p className="mt-3 text-small text-neutral-600">
                  Step {step} of {STEPS.length} · {STEPS[step - 1].label}
                </p>
              </div>

              <div className="mt-4 hidden items-center gap-3 md:flex">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-200">
                  <div
                    className="h-full rounded-full bg-neutral-900 transition-all duration-base"
                    style={{ width: `${(step / STEPS.length) * 100}%` }}
                  />
                </div>
                <span className="shrink-0 text-small text-neutral-600">
                  Step {step} of {STEPS.length}
                </span>
              </div>
            </>
          )}

          <div className="mt-8 overflow-x-hidden">
            {submitted ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  <Info size={32} />
                </div>
                <h1 className="mt-6 text-h2 text-neutral-900">That&apos;s the end of the demo.</h1>
                <p className="mt-3 max-w-prose68 text-body text-neutral-700">
                  This is a prototype, so your request wasn&apos;t sent and no one will contact you. Your answers are
                  saved only in this browser.
                </p>

                <Card className="mt-8 w-full text-left">
                  <dl className="space-y-3 text-small">
                    <div className="flex justify-between gap-4">
                      <dt className="text-neutral-500">Contact</dt>
                      <dd className="text-right font-medium text-neutral-900">{railValues.contact}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-neutral-500">Service</dt>
                      <dd className="text-right font-medium text-neutral-900">{railValues.service}</dd>
                    </div>
                    {serviceList && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-neutral-500">Services</dt>
                        <dd className="text-right font-medium text-neutral-900">{serviceList}</dd>
                      </div>
                    )}
                    <div className="flex justify-between gap-4">
                      <dt className="text-neutral-500">Location</dt>
                      <dd className="text-right font-medium text-neutral-900">{railValues.location}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-neutral-500">Timing</dt>
                      <dd className="text-right font-medium text-neutral-900">{railValues.timing}</dd>
                    </div>
                  </dl>
                </Card>

                <p className="mt-6 text-small text-neutral-600">
                  Prefer to talk now?{" "}
                  <button
                    type="button"
                    onClick={openTawkChat}
                    className="font-semibold text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-brand-400 hover:text-brand-700"
                  >
                    Chat with a specialist
                  </button>
                </p>

                <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
                  <Button as={Link} to="/" size="lg" className="w-full sm:w-auto">
                    Back to home
                  </Button>
                </div>
              </div>
            ) : (
              <div key={step} ref={stepRef} tabIndex={-1} className={`${stepAnimationClass} focus:outline-none`}>
                {step === 1 && (
                  <div>
                    <h1 className="text-h2 text-neutral-900">Let&apos;s start with you.</h1>
                    <p className="mt-2 text-body text-neutral-700">
                      This is a prototype, so nothing you type here is sent.
                    </p>

                    <div className="mt-6 space-y-5">
                      <div>
                        <label htmlFor="contact-name" className="text-small font-medium text-neutral-700">
                          Your name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(event) => update({ name: event.target.value })}
                          onBlur={() => markTouched("name")}
                          aria-invalid={visibleError("name") ? true : undefined}
                          aria-describedby={visibleError("name") ? "contact-name-error" : undefined}
                          placeholder="Ex: Jane Rivera"
                          className={`mt-2 h-tap w-full rounded-full border bg-neutral-0 px-4 text-body text-neutral-900 placeholder:text-neutral-600 focus:outline-none focus:ring-2 ${inputStateClasses(
                            visibleError("name")
                          )}`}
                        />
                        <FieldError id="contact-name-error" message={visibleError("name")} />
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="text-small font-medium text-neutral-700">
                          Phone number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(event) => update({ phone: event.target.value })}
                          onBlur={() => markTouched("phone")}
                          aria-invalid={visibleError("phone") ? true : undefined}
                          aria-describedby={visibleError("phone") ? "contact-phone-error" : undefined}
                          placeholder="Ex: (305) 555 0123"
                          className={`mt-2 h-tap w-full rounded-full border bg-neutral-0 px-4 text-body text-neutral-900 placeholder:text-neutral-600 focus:outline-none focus:ring-2 ${inputStateClasses(
                            visibleError("phone")
                          )}`}
                        />
                        <FieldError id="contact-phone-error" message={visibleError("phone")} />
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                    <div>
                      <h1 className="text-h2 text-neutral-900">What do you need done?</h1>
                      <p className="mt-2 text-body text-neutral-700">
                        Pick the area your job falls under. You&apos;ll describe the work itself next.
                      </p>

                      <>
                        {/* Categories that aren't live are disabled, not hidden.
                            Hiding them would leave someone hunting for
                            "Plumbing"; showing them as selectable let the whole
                            wizard finish and promised a specialist call for a
                            trade with no pros behind it. Same SOON treatment as
                            the /categories tabs. */}
                        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                          {categories.map((cat) => {
                            const Icon = getCategoryIcon(cat.icon);
                            const selected = form.categorySlug === cat.slug;
                            const isSoon = cat.status !== "active";
                            return (
                              <button
                                key={cat.slug}
                                type="button"
                                disabled={isSoon}
                                onClick={() => {
                                  update({ categorySlug: cat.slug, serviceSlugs: [] });
                                  markTouched("categorySlug");
                                }}
                                className={`flex min-h-tap flex-col items-start gap-2 rounded-lg border p-3 text-left transition-colors duration-fast ${
                                  isSoon
                                    ? "cursor-not-allowed border-hairline bg-neutral-50"
                                    : selected
                                      ? "border-emphasis border-brand-400 bg-brand-50"
                                      : "border-hairline-strong bg-neutral-0 hover:border-brand-400"
                                }`}
                              >
                                <Icon
                                  size={18}
                                  className={
                                    isSoon ? "text-neutral-400" : selected ? "text-brand-700" : "text-neutral-500"
                                  }
                                />
                                <span className="flex flex-wrap items-center gap-1.5">
                                  <span
                                    className={`text-small font-medium ${
                                      isSoon ? "text-neutral-500" : "text-neutral-900"
                                    }`}
                                  >
                                    {cat.name}
                                  </span>
                                  {isSoon && (
                                    <span className="rounded-sm bg-neutral-200 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-neutral-600">
                                      Soon
                                    </span>
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <p className="mt-3 text-small text-neutral-600">
                          Cleaning is the only category live in Miami today.{" "}
                          <Link to="/categories" className="font-semibold text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-brand-400 hover:text-brand-700">
                            See what&apos;s opening next
                          </Link>
                          .
                        </p>

                        <FieldError id="category-error" message={visibleError("categorySlug")} />
                      </>

                    </div>
                  )}

                {step === 3 && (
                    <div>
                      <h1 className="text-h2 text-neutral-900">
                        {category ? `Tell us about the ${category.name.toLowerCase()} job.` : "Tell us about the job."}
                      </h1>
                      <p className="mt-2 text-body text-neutral-700">
                        Pick what you need and add anything a pro should know before quoting.
                      </p>

                    {form.categorySlug === "cleaning" && (
                      <div className="mt-6">
                        <p className="text-small font-medium text-neutral-700">
                          Which cleaning services? <span className="text-neutral-500">(select all that apply)</span>
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {cleaningServices.map((service) => {
                            const Icon = getCleaningServiceIcon(service.slug);
                            const selected = form.serviceSlugs.includes(service.slug);
                            return (
                              <button
                                key={service.slug}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => toggleService(service.slug)}
                                className={`inline-flex h-tap items-center gap-2 whitespace-nowrap rounded-full border px-4 text-small font-medium transition-colors duration-fast ${
                                  selected
                                    ? "border-brand-400 bg-brand-50 text-brand-700"
                                    : "border-hairline-strong text-neutral-700 hover:border-brand-400"
                                }`}
                              >
                                {selected ? <Check size={16} /> : <Icon size={16} />}
                                {service.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="mt-6">
                      <label htmlFor="job-description" className="text-small font-medium text-neutral-700">
                        Describe the job <span className="text-neutral-500">(optional)</span>
                      </label>
                      <textarea
                        id="job-description"
                        rows={3}
                        value={form.jobDescription}
                        onChange={(event) => update({ jobDescription: event.target.value })}
                        placeholder="Ex: Deep clean for a 2-bedroom apartment before move-in."
                        className="mt-2 w-full rounded-lg border border-hairline-strong bg-neutral-0 p-3 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-700"
                      />
                    </div>

                    </div>
                  )}

                {step === 4 && (
                  <div>
                    <h1 className="text-h2 text-neutral-900">Where&apos;s the job?</h1>
                    <p className="mt-2 text-body text-neutral-700">
                      This helps us match pros who actually serve your area.
                    </p>

                    <div className="mt-6 space-y-5">
                      <div>
                        <label htmlFor="address" className="text-small font-medium text-neutral-700">
                          Street address
                        </label>
                        <div
                          className={`mt-2 flex h-tap items-center gap-2 rounded-full border bg-neutral-0 px-4 focus-within:ring-2 ${inputStateClasses(
                            visibleError("address")
                          )}`}
                        >
                          <MapPin size={18} className="shrink-0 text-neutral-500" />
                          <input
                            id="address"
                            type="text"
                            value={form.address}
                            onChange={(event) => update({ address: event.target.value })}
                            onBlur={() => markTouched("address")}
                            aria-invalid={visibleError("address") ? true : undefined}
                            aria-describedby={visibleError("address") ? "address-error" : undefined}
                            placeholder="Ex: 123 SW 8th St"
                            className="h-full w-full bg-transparent text-body text-neutral-900 placeholder:text-neutral-600 focus:outline-none"
                          />
                        </div>
                        <FieldError id="address-error" message={visibleError("address")} />
                      </div>

                      <div>
                        <label htmlFor="neighborhood" className="text-small font-medium text-neutral-700">
                          Neighborhood
                        </label>
                        <select
                          id="neighborhood"
                          value={form.neighborhood}
                          onChange={(event) => {
                            update({ neighborhood: event.target.value });
                            markTouched("neighborhood");
                          }}
                          onBlur={() => markTouched("neighborhood")}
                          aria-invalid={visibleError("neighborhood") ? true : undefined}
                          aria-describedby={visibleError("neighborhood") ? "neighborhood-error" : undefined}
                          className={`mt-2 h-tap w-full rounded-full border bg-neutral-0 px-4 text-body text-neutral-900 focus:outline-none focus:ring-2 ${inputStateClasses(
                            visibleError("neighborhood")
                          )}`}
                        >
                          <option value="">Select a neighborhood</option>
                          {NEIGHBORHOODS.map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                        <FieldError id="neighborhood-error" message={visibleError("neighborhood")} />
                        <p className="mt-2 text-caption text-neutral-600">Neatlyfy currently serves Miami, FL.</p>
                      </div>

                      <div>
                        <label htmlFor="access-notes" className="text-small font-medium text-neutral-700">
                          Access notes <span className="text-neutral-500">(optional)</span>
                        </label>
                        <textarea
                          id="access-notes"
                          rows={2}
                          value={form.accessNotes}
                          onChange={(event) => update({ accessNotes: event.target.value })}
                          placeholder="Gate code, parking, pets, anything a pro should know before arriving."
                          className="mt-2 w-full rounded-lg border border-hairline-strong bg-neutral-0 p-3 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-700"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div>
                    <h1 className="text-h2 text-neutral-900">When do you need it?</h1>
                    <p className="mt-2 text-body text-neutral-700">
                      This helps pros tell you who is actually available.
                    </p>

                    <div className="mt-6 space-y-3">
                      {TIMING_OPTIONS.map(({ id, label, desc, Icon }) => {
                        const selected = form.timing === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => {
                              update({ timing: id });
                              markTouched("timing");
                            }}
                            className={`flex w-full min-h-[76px] items-center gap-4 rounded-lg border p-4 text-left transition-colors duration-fast ${
                              selected
                                ? "border-emphasis border-brand-400 bg-brand-50"
                                : "border-hairline-strong bg-neutral-0 hover:border-brand-400"
                            }`}
                          >
                            <span
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                                selected ? "bg-brand-400 text-neutral-900" : "bg-neutral-50 text-neutral-500"
                              }`}
                            >
                              <Icon size={18} />
                            </span>
                            <span className="flex-1">
                              <span className="block text-body font-semibold text-neutral-900">{label}</span>
                              <span className="block text-small text-neutral-600">{desc}</span>
                            </span>
                            <span
                              className={`h-5 w-5 shrink-0 rounded-full border-2 ${
                                selected ? "border-neutral-900 bg-neutral-900" : "border-hairline-strong"
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}

                      {form.timing === "specific-date" && (
                        <div className="pl-4">
                          <label htmlFor="request-date" className="text-small font-medium text-neutral-700">
                            Pick a date
                          </label>
                          <input
                            id="request-date"
                            type="date"
                            min={todayLocalIso()}
                            value={form.date}
                            onChange={(event) => update({ date: event.target.value })}
                            onBlur={() => markTouched("date")}
                            aria-invalid={visibleError("date") ? true : undefined}
                            aria-describedby={visibleError("date") ? "request-date-error" : undefined}
                            className={`mt-2 h-tap w-full max-w-xs rounded-full border bg-neutral-0 px-4 text-body text-neutral-900 focus:outline-none focus:ring-2 ${inputStateClasses(
                              visibleError("date")
                            )}`}
                          />
                          <FieldError id="request-date-error" message={visibleError("date")} />
                        </div>
                      )}

                      <FieldError id="timing-error" message={visibleError("timing")} />
                    </div>
                  </div>
                )}

                {step === 6 && (
                  <div>
                    <h1 className="text-h2 text-neutral-900">Review your request</h1>
                    <p className="mt-2 text-body text-neutral-700">
                      Double check the details below.
                    </p>

                    <Card className="mt-6">
                      <dl className="divide-y divide-hairline">
                        <div className="flex items-start justify-between gap-4 py-3 first:pt-0">
                          <dt className="text-small text-neutral-500">Contact</dt>
                          <dd className="text-right text-small font-medium text-neutral-900">
                            {form.name} · {form.phone}
                          </dd>
                        </div>
                        <div className="flex items-start justify-between gap-4 py-3">
                          <dt className="text-small text-neutral-500">Service</dt>
                          <dd className="text-right text-small font-medium text-neutral-900">
                            {[railValues.service, serviceList || railValues.scope].filter(Boolean).join(" · ") || "Not set"}
                          </dd>
                        </div>
                        <div className="flex items-start justify-between gap-4 py-3">
                          <dt className="text-small text-neutral-500">Address</dt>
                          <dd className="max-w-[60%] text-right text-small font-medium text-neutral-900">
                            {form.address}, {form.neighborhood}, FL
                          </dd>
                        </div>
                        <div className="flex items-start justify-between gap-4 py-3">
                          <dt className="text-small text-neutral-500">Timing</dt>
                          <dd className="text-right text-small font-medium text-neutral-900">
                            {railValues.timing || "Not set"}
                          </dd>
                        </div>
                        {form.jobDescription && (
                          <div className="flex items-start justify-between gap-4 py-3 last:pb-0">
                            <dt className="text-small text-neutral-500">Description</dt>
                            <dd className="max-w-[60%] text-right text-small text-neutral-700">
                              {form.jobDescription}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </Card>

                    <div className="mt-6">
                      <label htmlFor="final-notes" className="text-small font-medium text-neutral-700">
                        Anything else? <span className="text-neutral-500">(optional)</span>
                      </label>
                      <textarea
                        id="final-notes"
                        rows={3}
                        value={form.notes}
                        onChange={(event) => update({ notes: event.target.value })}
                        placeholder="Budget in mind, preferred time of day, must-haves..."
                        className="mt-2 w-full rounded-lg border border-hairline-strong bg-neutral-0 p-3 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-700"
                      />
                    </div>

                    <div className="mt-6">
                      <p className="text-small font-medium text-neutral-700">
                        Add photos <span className="text-neutral-500">(optional)</span>
                      </p>
                      <label
                        htmlFor="photo-upload"
                        className="mt-2 flex min-h-[96px] cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-hairline-strong bg-neutral-0 p-4 text-center transition-colors duration-fast hover:border-brand-400"
                      >
                        <ImagePlus size={20} className="text-neutral-500" />
                        <span className="text-small text-neutral-600">Tap to add a photo of the space</span>
                        <input
                          id="photo-upload"
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handlePhotoChange}
                          className="sr-only"
                        />
                      </label>
                      <p className="mt-2 text-caption text-neutral-600">
                        Prototype: photos aren&apos;t uploaded, only the file names are listed here.
                      </p>
                      {photos.length > 0 && (
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {photos.map((name, i) => (
                            <li
                              key={`${name}-${i}`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-caption text-neutral-700"
                            >
                              {name}
                              <button
                                type="button"
                                aria-label={`Remove ${name}`}
                                onClick={() => setPhotos((prev) => prev.filter((_, idx) => idx !== i))}
                                className="text-neutral-500 hover:text-neutral-900"
                              >
                                <X size={12} />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* pr-20 below md keeps the primary action clear of the floating chat
              launcher, which used to cover 46% of this button and swallow the
              tap aimed at it. */}
          {!submitted && (
            <div className="fixed inset-x-0 bottom-0 z-mobileBar mt-8 flex items-center justify-between gap-4 border-t border-hairline bg-neutral-25/95 px-6 py-4 pr-20 backdrop-blur md:static md:z-auto md:mx-0 md:border-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={goBack}
                  className="inline-flex h-11 items-center text-body font-semibold text-neutral-900 hover:text-brand-700 hover:underline"
                >
                  Back
                </button>
              ) : (
                <span />
              )}
              {step < STEPS.length ? (
                <Button onClick={goNext} className="w-auto">
                  Continue
                </Button>
              ) : (
                <Button onClick={handleSubmit} className="w-auto">
                  Finish demo
                </Button>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
