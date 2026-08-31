import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Check,
  CalendarClock,
  CalendarRange,
  CalendarDays,
  Clock,
  MapPin,
  ImagePlus,
  X,
  CheckCircle2,
  MessageCircle,
  User,
  Sparkles,
  ClipboardCheck,
} from "lucide-react";
import Button from "../components/shared/Button";
import Card from "../components/shared/Card";
import { WizardStepper } from "../components/ui/wizard-stepper";
import { categories } from "../data/categories";
import { cleaningServices } from "../data/cleaningServices";
import { getCategoryIcon, getCleaningServiceIcon } from "../lib/icons";
import * as storage from "../lib/localStorage";
import { openTawkChat } from "../lib/tawk";
import { market } from "../data/market";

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

const STEPS = [
  { key: "contact", label: "Contact", Icon: User },
  { key: "service", label: "Service", Icon: Sparkles },
  { key: "location", label: "Location", Icon: MapPin },
  { key: "timing", label: "Timing", Icon: CalendarClock },
  { key: "details", label: "Details", Icon: ClipboardCheck },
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

// Strips everything but digits so "+1 (305) 000-0000" and "3050000000" count
// the same way when checking for a real phone number.
const digitsOnly = (value) => value.replace(/\D/g, "");

// /request — composition-map.md "3 · Request wizard". No Navbar/Footer (see
// App.jsx): the diptych ink panel is this page's own chrome. Fully local
// state, no backend — on submit, contact info goes to
// localStorage["neatlyfy:contact"] and the request goes to
// localStorage["neatlyfy:request"] (see src/lib/localStorage.js), purely so
// /client can render an honest "your request" summary. Nothing is sent over
// the network.
//
// ?category=cleaning (linked from /categories/cleaning) locks the Service
// step to cleaning and skips the category picker entirely — Sprint 2 made
// this the primary entry point since cleaning is the only live category.
export default function RequestWizard() {
  const [searchParams] = useSearchParams();
  const cleaningPreset = searchParams.get("category") === "cleaning";

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(() => ({
    name: "",
    phone: "",
    categorySlug: cleaningPreset ? "cleaning" : "",
    serviceSlugs: [],
    jobDescription: "",
    address: "",
    neighborhood: "",
    accessNotes: "",
    timing: "",
    date: "",
    notes: "",
  }));
  const [photos, setPhotos] = useState([]);

  const stepAnimationClass = direction >= 0 ? "wizard-step-forward" : "wizard-step-back";

  const update = (patch) => setForm((f) => ({ ...f, ...patch }));

  const toggleService = (slug) =>
    setForm((f) => ({
      ...f,
      serviceSlugs: f.serviceSlugs.includes(slug)
        ? f.serviceSlugs.filter((s) => s !== slug)
        : [...f.serviceSlugs, slug],
    }));

  const stepValid = {
    1: form.name.trim().length > 0 && digitsOnly(form.phone).length >= 10,
    2: Boolean(form.categorySlug),
    3: form.address.trim().length > 2 && Boolean(form.neighborhood),
    4: Boolean(form.timing) && (form.timing !== "specific-date" || Boolean(form.date)),
    5: true,
  };

  function goNext() {
    if (!stepValid[step]) return;
    if (step === 1) {
      // Saved as soon as Contact is confirmed, not deferred to final submit
      // — /client can greet a visitor by name even if they abandon the
      // wizard before finishing.
      storage.set("contact", { name: form.name.trim(), phone: form.phone.trim() });
    }
    if (step < STEPS.length) {
      setDirection(1);
      setStep(step + 1);
    }
  }
  function goBack() {
    if (step > 1) {
      setDirection(-1);
      setStep(step - 1);
    }
  }

  function handleSubmit() {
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
      timingLabel: timing?.label,
      date: form.date,
      notes: form.notes,
      submittedAt: new Date().toISOString(),
    });
    setSubmitted(true);
  }

  function handlePhotoChange(event) {
    const files = Array.from(event.target.files || []);
    setPhotos((prev) => [...prev, ...files.map((f) => f.name)].slice(0, 6));
    event.target.value = "";
  }

  const category = categories.find((c) => c.slug === form.categorySlug);
  const selectedServices = cleaningServices.filter((s) => form.serviceSlugs.includes(s.slug));
  const timing = TIMING_OPTIONS.find((t) => t.id === form.timing);

  const railValues = {
    contact: form.name || null,
    service: category
      ? `${category.name}${selectedServices.length ? ` · ${selectedServices.length} service${selectedServices.length > 1 ? "s" : ""}` : ""}`
      : null,
    location: form.neighborhood ? `${form.neighborhood}, FL` : null,
    timing: timing ? `${timing.label}${form.timing === "specific-date" && form.date ? ` · ${form.date}` : ""}` : null,
    details: null,
  };

  return (
    <div className="flex min-h-[600px] max-h-screen flex-col overflow-auto md:flex-row">
      {/* Ink panel — collapses to an 88px top strip below md per responsive-spec.yaml */}
      <aside className="relative flex h-[88px] max-h-screen shrink-0 items-center justify-center overflow-hidden bg-neutral-900 px-6 md:h-auto md:w-[34%] md:flex-col md:items-start md:justify-between md:px-10 md:py-10 lg:w-[38%]">
        <Link to="/" className="md:mb-10">
          <img src="/brand/neatlyfy-logo-inverse.svg" alt="Neatlyfy" className="h-7 w-auto md:h-8" />
        </Link>

        <ol className="hidden md:flex md:flex-1 md:flex-col md:justify-center md:gap-6">
          {STEPS.map((s, i) => {
            const num = i + 1;
            const state = num < step || submitted ? "done" : num === step ? "current" : "pending";
            const StepIcon = s.Icon;
            return (
              <li key={s.key} className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-base ${
                    state === "done"
                      ? "border-teal-400 bg-teal-400 text-neutral-900"
                      : state === "current"
                        ? "border-teal-400 text-teal-400"
                        : "border-neutral-700 text-neutral-500"
                  }`}
                >
                  {state === "done" ? <Check size={16} /> : <StepIcon size={16} />}
                </span>
                <div>
                  <p className={`text-body font-medium ${state === "pending" ? "text-neutral-500" : "text-neutral-0"}`}>
                    {s.label}
                  </p>
                  {railValues[s.key] && <p className="mt-0.5 text-small text-neutral-400">{railValues[s.key]}</p>}
                </div>
              </li>
            );
          })}
        </ol>

        <p className="hidden text-caption text-neutral-500 md:block">Takes about 90 seconds</p>
      </aside>

      {/* Paper panel */}
      <main className="flex flex-1 flex-col bg-neutral-25">
        <div className="mx-auto flex w-full max-w-[640px] flex-1 flex-col px-6 py-8 md:px-10 md:py-14">
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={openTawkChat}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1.5 text-caption font-semibold text-neutral-700 transition-colors duration-fast hover:border-teal-400 hover:text-neutral-900"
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
                <p className="mt-3 text-small text-neutral-500">
                  Step {step} of {STEPS.length} · {STEPS[step - 1].label}
                </p>
              </div>

              <div className="mt-4 hidden items-center gap-3 md:flex">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-200">
                  <div
                    className="h-full rounded-full bg-teal-600 transition-all duration-base"
                    style={{ width: `${(step / STEPS.length) * 100}%` }}
                  />
                </div>
                <span className="shrink-0 text-small text-neutral-500">
                  Step {step} of {STEPS.length}
                </span>
              </div>
            </>
          )}

          <div className="mt-8 flex-1 overflow-x-hidden">
            {submitted ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                  <CheckCircle2 size={32} />
                </div>
                <h1 className="mt-6 text-h2 text-neutral-900">Your request has been sent!</h1>
                <p className="mt-3 max-w-prose68 text-body text-neutral-700">
                  A specialist will contact you within 2 hours.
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
                    className="font-semibold text-teal-700 hover:underline"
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
              <div key={step} className={stepAnimationClass}>
                {step === 1 && (
                  <div>
                    <h1 className="text-h2 text-neutral-900">Let&apos;s start with you.</h1>
                    <p className="mt-2 text-body text-neutral-700">
                      So a specialist can reach out about your request.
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
                          placeholder="Jane Rivera"
                          className="mt-2 h-tap w-full rounded-md border border-neutral-300 bg-neutral-0 px-4 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-teal-700"
                        />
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
                          placeholder="+1 (305) 000-0000"
                          className="mt-2 h-tap w-full rounded-md border border-neutral-300 bg-neutral-0 px-4 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-teal-700"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    {cleaningPreset ? (
                      <>
                        <h1 className="text-h2 text-neutral-900">Build your cleaning package.</h1>
                        <p className="mt-2 text-body text-neutral-700">
                          Select every service you need. You can add details after.
                        </p>
                      </>
                    ) : (
                      <>
                        <h1 className="text-h2 text-neutral-900">What do you need done?</h1>
                        <p className="mt-2 text-body text-neutral-700">
                          Pick a category to get started. You can add details after.
                        </p>
                      </>
                    )}

                    {!cleaningPreset && (
                      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {categories.map((cat) => {
                          const Icon = getCategoryIcon(cat.icon);
                          const selected = form.categorySlug === cat.slug;
                          return (
                            <button
                              key={cat.slug}
                              type="button"
                              onClick={() => update({ categorySlug: cat.slug, serviceSlugs: [] })}
                              className={`flex min-h-tap flex-col items-start gap-2 rounded-md border p-3 text-left transition-colors duration-fast ${
                                selected
                                  ? "border-emphasis border-teal-400 bg-teal-50"
                                  : "border-neutral-300 bg-neutral-0 hover:border-teal-400"
                              }`}
                            >
                              <Icon size={18} className={selected ? "text-teal-700" : "text-neutral-500"} />
                              <span className="text-small font-medium text-neutral-900">{cat.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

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
                                    ? "border-teal-400 bg-teal-50 text-teal-700"
                                    : "border-neutral-300 text-neutral-700 hover:border-teal-400"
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
                        className="mt-2 w-full rounded-md border border-neutral-300 bg-neutral-0 p-3 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-teal-700"
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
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
                        <div className="mt-2 flex h-tap items-center gap-2 rounded-md border border-neutral-300 bg-neutral-0 px-4 focus-within:ring-2 focus-within:ring-teal-700">
                          <MapPin size={18} className="shrink-0 text-neutral-500" />
                          <input
                            id="address"
                            type="text"
                            value={form.address}
                            onChange={(event) => update({ address: event.target.value })}
                            placeholder="123 SW 8th St"
                            className="h-full w-full bg-transparent text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="neighborhood" className="text-small font-medium text-neutral-700">
                          Neighborhood
                        </label>
                        <select
                          id="neighborhood"
                          value={form.neighborhood}
                          onChange={(event) => update({ neighborhood: event.target.value })}
                          className="mt-2 h-tap w-full rounded-md border border-neutral-300 bg-neutral-0 px-4 text-body text-neutral-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                        >
                          <option value="">Select a neighborhood</option>
                          {NEIGHBORHOODS.map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                        <p className="mt-2 text-caption text-neutral-500">Neatlyfy currently serves Miami, FL.</p>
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
                          className="mt-2 w-full rounded-md border border-neutral-300 bg-neutral-0 p-3 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-teal-700"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 4 && (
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
                            onClick={() => update({ timing: id })}
                            className={`flex w-full min-h-[76px] items-center gap-4 rounded-md border p-4 text-left transition-colors duration-fast ${
                              selected
                                ? "border-emphasis border-teal-400 bg-teal-50"
                                : "border-neutral-300 bg-neutral-0 hover:border-teal-400"
                            }`}
                          >
                            <span
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                                selected ? "bg-teal-400 text-neutral-900" : "bg-neutral-50 text-neutral-500"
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
                                selected ? "border-teal-600 bg-teal-600" : "border-neutral-300"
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
                            min={new Date().toISOString().slice(0, 10)}
                            value={form.date}
                            onChange={(event) => update({ date: event.target.value })}
                            className="mt-2 h-tap w-full max-w-xs rounded-md border border-neutral-300 bg-neutral-0 px-4 text-body text-neutral-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div>
                    <h1 className="text-h2 text-neutral-900">Review your request</h1>
                    <p className="mt-2 text-body text-neutral-700">
                      Double check the details below. Pros will see exactly this.
                    </p>

                    <Card className="mt-6">
                      <dl className="divide-y divide-neutral-200">
                        <div className="flex items-start justify-between gap-4 py-3 first:pt-0">
                          <dt className="text-small text-neutral-500">Contact</dt>
                          <dd className="text-right text-small font-medium text-neutral-900">
                            {form.name} · {form.phone}
                          </dd>
                        </div>
                        <div className="flex items-start justify-between gap-4 py-3">
                          <dt className="text-small text-neutral-500">Service</dt>
                          <dd className="text-right text-small font-medium text-neutral-900">
                            {railValues.service || "Not set"}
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
                        className="mt-2 w-full rounded-md border border-neutral-300 bg-neutral-0 p-3 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-teal-700"
                      />
                    </div>

                    <div className="mt-6">
                      <p className="text-small font-medium text-neutral-700">
                        Add photos <span className="text-neutral-500">(optional)</span>
                      </p>
                      <label
                        htmlFor="photo-upload"
                        className="mt-2 flex min-h-[96px] cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-neutral-300 bg-neutral-0 p-4 text-center transition-colors duration-fast hover:border-teal-400"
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

          {!submitted && (
            <div className="sticky bottom-0 -mx-6 mt-8 flex items-center justify-between border-t border-neutral-200 bg-neutral-25/95 px-6 py-4 backdrop-blur md:static md:mx-0 md:border-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
              {step > 1 ? (
                <button type="button" onClick={goBack} className="text-body font-semibold text-teal-700 hover:underline">
                  Back
                </button>
              ) : (
                <span />
              )}
              {step < STEPS.length ? (
                <Button onClick={goNext} disabled={!stepValid[step]} className="w-auto">
                  Continue
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={!stepValid[STEPS.length]} className="w-auto">
                  Send to our team
                </Button>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
