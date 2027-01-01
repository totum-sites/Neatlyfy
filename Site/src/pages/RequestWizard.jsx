import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  Info,
  ListChecks,
  MapPin,
  MessageCircle,
  Sparkles,
  User,
} from "lucide-react";
import Button from "../components/shared/Button";
import Seo from "../components/shared/Seo";
import {
  ContactStep,
  DetailsStep,
  LocationStep,
  ServiceStep,
  Summary,
  TIMING_OPTIONS,
  TimingStep,
} from "../components/request/steps";
import { isZipToCheck, placeLabel } from "../data/areas";
import { cleaningServices } from "../data/cleaningServices";
import { answeredQuestions } from "../data/jobQuestions";
import { pros } from "../data/pros";
import { formatDate } from "../lib/format";
import * as storage from "../lib/localStorage";
import {
  ARRIVAL_PARAMS,
  MAX_PHOTOS,
  clampStep,
  clearDraft,
  initialDraft,
  readDraft,
  writeDraft,
} from "../lib/requestDraft";
import { FIELD_VALIDATORS, STEPS, failingFields } from "../lib/requestValidators";
import { CONSENT_VERSION } from "../lib/consent";
import { openTawkChat } from "../lib/tawk";

const LAST_STEP = STEPS.length;

const STEP_VIEWS = {
  service: { Icon: Sparkles, View: ServiceStep },
  details: { Icon: ListChecks, View: DetailsStep },
  location: { Icon: MapPin, View: LocationStep },
  timing: { Icon: CalendarClock, View: TimingStep },
  contact: { Icon: User, View: ContactStep },
};

// Where to send focus when a field fails. Choice grids have no single input to
// focus, so they get an inline message instead.
const FIELD_FOCUS_ID = {
  zip: "zip",
  city: "city",
  date: "request-date",
  name: "contact-name",
  phone: "contact-phone",
  agreeTerms: "agree-terms",
};

// /request. No Navbar/Footer (see App.jsx). Local state only: on submit the
// contact goes to localStorage["neatlyfy:contact"] and the job to
// localStorage["neatlyfy:request"], so /client and /pros can show them. Nothing
// is sent over the network.
export default function RequestWizard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [initial] = useState(() => {
    const draft = readDraft();
    const request = storage.get("request");
    // Reloading the confirmation: history keeps `submitted`, and the draft was
    // erased on submit. A draft means the form was edited again after that.
    const sent = location.state?.submitted === true && !draft && Boolean(request);
    return { ...initialDraft({ params: searchParams, draft, contact: storage.get("contact"), request, sent }), sent };
  });
  const [form, setForm] = useState(initial.form);
  const [photos, setPhotos] = useState(initial.photos);
  const [touched, setTouched] = useState({});
  const [sentForm, setSentForm] = useState(initial.sent ? initial.form : null);

  // The step lives in ?step= so the browser's Back and Forward move through it.
  // A link that already names the service starts at the details.
  const wanted = searchParams.get("step") ?? (searchParams.has("service") ? "2" : null);
  const step = searchParams.get("edit") === "1" ? 1 : clampStep(wanted, form);
  // The confirmation has its own history entry, so Back returns to the form.
  const submitted = location.state?.submitted === true && sentForm === form;

  const [nav, setNav] = useState({ step, direction: 1 });
  if (nav.step !== step) setNav({ step, direction: step > nav.step ? 1 : -1 });

  function goToStep(target, options) {
    const next = new URLSearchParams(searchParams);
    next.set("step", String(target));
    setSearchParams(next, options);
  }

  // Arrival params are used up at once, so a reload keeps later edits instead of
  // applying them again. A step the form can't reach yet is corrected too.
  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    if (next.has("step") || next.has("service")) next.set("step", String(step));
    ARRIVAL_PARAMS.forEach((name) => next.delete(name));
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
    window.scrollTo(0, 0);
    stepRef.current?.focus({ preventScroll: true });
  }, [step, submitted]);

  const update = (patch) => setForm((f) => ({ ...f, ...patch }));
  const touch = (...fields) => setTouched((t) => ({ ...t, ...Object.fromEntries(fields.map((f) => [f, true])) }));
  // An error only surfaces once the user has left the field or pressed
  // Continue, so the form never scolds someone mid-typing.
  const errorOf = (field) => (touched[field] ? FIELD_VALIDATORS[field](form) : null);

  function revealErrors(target) {
    touch(...STEPS[target - 1].fields);
    document.getElementById(FIELD_FOCUS_ID[failingFields(target, form)[0]])?.focus();
  }

  // Continue is never disabled: a dead button explains nothing. Pressing it
  // shows what is missing and jumps to it.
  function goNext() {
    if (failingFields(step, form).length > 0) revealErrors(step);
    else goToStep(step + 1, { state: { previousStep: step } });
  }

  function goBack() {
    // Pop the entry when the one below is the previous step, so Back and
    // Continue don't pile up duplicates. A deep link has nothing below it.
    if (location.state?.previousStep === step - 1) navigate(-1);
    else goToStep(step - 1, { replace: true });
  }

  const serviceNames = cleaningServices.filter((s) => form.serviceSlugs.includes(s.slug)).map((s) => s.name);
  const answers = answeredQuestions(form.serviceSlugs, form.details);
  const preferredPro = pros.find((pro) => pro.slug === form.proSlug);
  const timingLabel =
    form.timing === "specific-date" && form.date
      ? formatDate(form.date)
      : TIMING_OPTIONS.find((t) => t.id === form.timing)?.label;

  function handleSubmit() {
    // clampStep already keeps an incomplete form off the last step, so only
    // this step's own fields can still be wrong here.
    if (failingFields(LAST_STEP, form).length > 0) {
      revealErrors(LAST_STEP);
      return;
    }
    storage.set("contact", { name: form.name.trim(), phone: form.phone.trim() });
    storage.set("request", {
      categorySlug: "cleaning",
      categoryName: "Cleaning",
      serviceSlugs: form.serviceSlugs,
      serviceNames,
      jobDescription: form.jobDescription.trim(),
      details: form.details,
      zip: form.zip,
      city: form.city,
      address: form.address.trim(),
      accessNotes: form.accessNotes,
      timing: form.timing,
      // /pros and /client print this as is.
      timingLabel,
      date: form.date,
      proSlug: form.proSlug,
      photos,
      submittedAt: new Date().toISOString(),
      // Proof of what was accepted: one field per box, plus the wording version.
      consent: { version: CONSENT_VERSION, terms: form.agreeTerms, texts: form.agreeTexts },
    });
    setSentForm(form);
    goToStep(LAST_STEP, { state: { submitted: true } });
  }

  // Short value of each step, for the rail beside the form.
  const railValues = {
    service: serviceNames.length > 1 ? `${serviceNames.length} services` : serviceNames[0] || (form.jobDescription.trim() && "Described"),
    details: answers.length > 0 && `${answers.length} ${answers.length === 1 ? "answer" : "answers"}`,
    location: form.city && placeLabel(form.city, form.zip),
    timing: timingLabel,
  };

  const summary = [
    { step: 1, label: "Service", value: serviceNames.join(", ") },
    { step: 1, label: "Notes", value: form.jobDescription.trim() },
    {
      step: 2,
      label: "Details",
      value: answers.map(({ label, value }) => `${label}: ${value}`).join(" · "),
    },
    { step: 2, label: "Photos", value: photos.length > 0 && `${photos.length} listed` },
    { step: 3, label: "Where", value: [form.address.trim(), placeLabel(form.city, form.zip)].filter(Boolean).join(", ") },
    { step: 4, label: "When", value: timingLabel },
  ].filter(({ value }) => value);

  const { View } = STEP_VIEWS[STEPS[step - 1].key];

  return (
    <div className="flex min-h-[calc(100dvh-37px)] flex-col bg-neutral-25 md:flex-row">
      <Seo
        title="Request a service"
        description="Try the Neatlyfy request flow. This is a prototype, nothing is sent."
        path="/request"
        noindex
      />

      <aside className="hidden shrink-0 bg-forest p-10 text-neutral-0 md:block md:w-[270px] lg:w-[340px]">
        <div className="sticky top-10">
          <Link to="/" className="inline-flex min-h-[44px] items-center">
            <img src="/brand/neatlyfy-logo-inverse.svg" alt="Neatlyfy home" className="h-8 w-auto" />
          </Link>
          <ol className="mt-12 space-y-6">
            {STEPS.map(({ key, label }, i) => {
              const { Icon } = STEP_VIEWS[key];
              const done = i + 1 < step || submitted;
              const current = i + 1 === step && !submitted;
              return (
                <li key={key} aria-current={current ? "step" : undefined} className="flex items-start gap-3.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] transition-colors duration-base ${
                      done
                        ? "bg-brand-400 text-neutral-900"
                        : current
                          ? "bg-neutral-0 text-brand-700"
                          : "bg-neutral-0/10 text-muted-inverse"
                    }`}
                  >
                    {done ? <Check size={18} aria-hidden="true" /> : <Icon size={18} aria-hidden="true" />}
                  </span>
                  <span className="min-w-0 pt-1.5">
                    <span className={`block text-[15px] font-bold leading-6 ${done || current ? "" : "text-muted-inverse"}`}>
                      {label}
                    </span>
                    {railValues[key] && (
                      <span className="block truncate text-small text-muted-inverse">{railValues[key]}</span>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </aside>

      <main id="main" tabIndex={-1} className="focus:outline-none flex min-w-0 flex-1 flex-col">
        <div className="flex min-h-[64px] items-center justify-between gap-3 px-5 md:justify-end md:px-10 md:pt-6">
          <Link to="/" className="inline-flex min-h-[44px] items-center md:hidden">
            <img src="/brand/neatlyfy-logo.svg" alt="Neatlyfy home" className="h-7 w-auto" />
          </Link>
          <Button variant="outline" size="sm" onClick={openTawkChat}>
            <MessageCircle size={16} aria-hidden="true" />
            Need help?
          </Button>
        </div>

        <div className="mx-auto flex w-full max-w-[720px] flex-1 flex-col px-5 pb-28 pt-3 md:px-10 md:pb-14 md:pt-6">
          {/* Announced on every step change; nothing else on the page says the form advanced. */}
          <p aria-live="polite" className="sr-only">
            {submitted
              ? "End of the demo. Your request was not sent."
              : `Step ${step} of ${LAST_STEP}: ${STEPS[step - 1].label}`}
          </p>

          {!submitted && (
            <div className="mb-7" aria-hidden="true">
              <div className="flex gap-1.5">
                {STEPS.map(({ key }, i) => (
                  <span
                    key={key}
                    className={`h-1.5 flex-1 rounded-full transition-colors duration-base ${
                      i < step ? "bg-brand-600" : "bg-neutral-200"
                    }`}
                  />
                ))}
              </div>
              <p className="mt-2.5 text-caption text-neutral-600">
                Step {step} of {LAST_STEP}
              </p>
            </div>
          )}

          <div
            key={submitted ? "sent" : step}
            ref={stepRef}
            tabIndex={-1}
            className={`focus:outline-none ${nav.direction >= 0 ? "wizard-step-forward" : "wizard-step-back"}`}
          >
            {submitted ? (
              <div className="py-6">
                <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <Info size={28} aria-hidden="true" />
                </span>
                <h1 className="mt-5 text-h2">That&apos;s the end of the demo.</h1>
                <p className="mt-3 max-w-prose68 text-neutral-600">
                  This is a prototype, so your request wasn&apos;t sent and no one will contact you. Your answers are
                  saved only in this browser.
                </p>
                <h2 className="mb-3 mt-8 text-h4">What our team would receive</h2>
                <Summary rows={[...summary, ...(preferredPro ? [{ label: "Asked for", value: preferredPro.name }] : [])]} />
                <p className="mt-4 max-w-prose68 text-small text-neutral-600">
                  {isZipToCheck(form.zip)
                    ? "Next, we would check if a pro can go to your ZIP code and let you know either way. If one can, we would send you their profile and price."
                    : "Next, we would pick a pro who fits the job and send you their profile and price."}{" "}
                  Nothing is booked until you say yes.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button as={Link} to="/client">
                    See your project
                  </Button>
                  <Button as={Link} to="/" variant="outline">
                    Back to home
                  </Button>
                </div>
              </div>
            ) : (
              <View
                form={form}
                update={update}
                errorOf={errorOf}
                touch={touch}
                photos={photos}
                setPhotos={setPhotos}
                maxPhotos={MAX_PHOTOS}
                preferredPro={preferredPro}
                summary={summary}
                goToStep={goToStep}
              />
            )}
          </div>

          {!submitted && (
            <div className="fixed inset-x-0 bottom-0 z-mobileBar flex items-center justify-between gap-4 border-t border-hairline bg-neutral-25 px-5 py-3 md:static md:z-auto md:mt-9 md:px-0 md:pb-0 md:pt-6">
              {step > 1 ? (
                <Button variant="ghost" onClick={goBack} className="-ml-3 px-3">
                  <ArrowLeft size={17} aria-hidden="true" />
                  Back
                </Button>
              ) : (
                <span />
              )}
              {step < LAST_STEP ? (
                <Button onClick={goNext}>
                  Continue
                  <ArrowRight size={17} aria-hidden="true" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} variant="accent">
                  Finish demo
                  <ArrowRight size={17} aria-hidden="true" />
                </Button>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
