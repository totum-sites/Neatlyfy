import { Link } from "react-router-dom";
import {
  CalendarClock,
  CalendarDays,
  CalendarRange,
  Check,
  Clock,
  ImagePlus,
  Pencil,
  X,
} from "lucide-react";
import Avatar from "../shared/Avatar";
import Button from "../shared/Button";
import {
  ChoiceGroup,
  ConsentBox,
  FieldError,
  INPUT,
  LABEL,
  Optional,
  PolicyLink,
  TextField,
  inputState,
} from "./fields";
import { isZipToCheck } from "../../data/areas";
import { cleaningServices } from "../../data/cleaningServices";
import { questionsFor } from "../../data/jobQuestions";
import { market } from "../../data/market";
import { todayLocalIso } from "../../lib/date";
import { getCleaningServiceIcon } from "../../lib/icons";
import { otherCityOfZip, zipPatch } from "../../lib/requestDraft";

// Every step gets the same props from RequestWizard:
//   form, update(patch), errorOf(field), touch(field)
// `photos`/`setPhotos` go to Details, `preferredPro`/`summary`/`goToStep` to Contact.

export const TIMING_OPTIONS = [
  { id: "this-week", label: "This week", desc: "I need this handled in the next few days.", Icon: CalendarClock },
  { id: "this-month", label: "This month", desc: "No rush, but within the next few weeks.", Icon: CalendarRange },
  { id: "specific-date", label: "Pick a date", desc: "I have a specific day in mind.", Icon: CalendarDays },
  { id: "flexible", label: "I'm flexible", desc: "Whenever a good pro is available.", Icon: Clock },
];

const toggle = (list, item) => (list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);

function StepTitle({ title, children }) {
  return (
    <>
      <h1 className="text-h2">{title}</h1>
      <p className="mt-2.5 text-body text-neutral-600">{children}</p>
    </>
  );
}

export function ServiceStep({ form, update, errorOf }) {
  return (
    <div>
      <StepTitle title="What do you need done?">
        Pick everything you want quoted. Cleaning is the only category open in the Bay Area today.{" "}
        <Link to="/categories" className="py-3 font-bold text-brand-700 hover:underline">
          See what&apos;s next
        </Link>
      </StepTitle>

      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
        {cleaningServices.map(({ slug, name }) => {
          const Icon = getCleaningServiceIcon(slug);
          const on = form.serviceSlugs.includes(slug);
          return (
            <li key={slug}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => update({ serviceSlugs: toggle(form.serviceSlugs, slug) })}
                className={`flex min-h-[58px] w-full items-center gap-3 rounded-md border px-3.5 text-left text-[15px] font-bold tracking-[-0.012em] transition-colors duration-fast ${
                  on
                    ? "border-brand-700 bg-brand-50 text-brand-900"
                    : "border-hairline-strong bg-neutral-0 hover:border-brand-700"
                }`}
              >
                <Icon size={20} className="shrink-0 text-brand-700" aria-hidden="true" />
                <span className="flex-1">{name}</span>
                {on && <Check size={18} className="shrink-0 text-brand-700" aria-hidden="true" />}
              </button>
            </li>
          );
        })}
      </ul>
      <FieldError id="service-error" message={errorOf("serviceSlugs")} />

      <div className="mt-6">
        <label htmlFor="job-description" className={LABEL}>
          In your own words
          <Optional />
        </label>
        <textarea
          id="job-description"
          rows={3}
          value={form.jobDescription}
          onChange={(event) => update({ jobDescription: event.target.value })}
          placeholder="Ex: Deep clean for a 2-bedroom apartment before move-in."
          className={`mt-2 py-3 ${INPUT} ${inputState(false)}`}
        />
      </div>
    </div>
  );
}

export function DetailsStep({ form, update, photos, setPhotos, maxPhotos }) {
  const questions = questionsFor(form.serviceSlugs);

  function handlePhotoChange(event) {
    const names = Array.from(event.target.files || [], (f) => f.name);
    setPhotos((prev) => [...prev, ...names].slice(0, maxPhotos));
    event.target.value = "";
  }

  return (
    <div>
      <StepTitle title="A few details">
        {questions.length > 0
          ? "Better details, a closer quote. Skip anything you're not sure about."
          : "Add a photo if you have one, or go straight to the next step."}
      </StepTitle>

      <div className="mt-7 space-y-7">
        {questions.map(({ id, label, options, multiple }) => (
          <ChoiceGroup
            key={id}
            name={id}
            label={label}
            options={options}
            multiple={multiple}
            value={form.details[id]}
            onChange={(value) => update({ details: { ...form.details, [id]: value } })}
          />
        ))}

        <div>
          <p className={LABEL}>
            Photos
            <Optional />
          </p>
          <label className="relative mt-2 flex min-h-[88px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border border-dashed border-neutral-400 bg-neutral-0 p-4 text-center transition-colors duration-fast focus-within:ring-2 focus-within:ring-brand-700 hover:border-brand-700">
            <ImagePlus size={20} className="text-brand-700" aria-hidden="true" />
            <span className="text-small font-bold">Add photos of the space</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoChange}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
          </label>
          <p className="mt-2 text-caption font-normal text-neutral-600">
            Prototype: photos aren&apos;t uploaded, only the file names are listed here. Up to {maxPhotos}.
          </p>
          {photos.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {photos.map((name, i) => (
                <li
                  key={`${name}-${i}`}
                  className="inline-flex max-w-full items-center rounded-md bg-neutral-100 pl-3 text-caption text-neutral-700"
                >
                  <span className="truncate">{name}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${name}`}
                    onClick={() => setPhotos((prev) => prev.filter((_, idx) => idx !== i))}
                    className="flex h-[44px] w-[44px] shrink-0 items-center justify-center text-neutral-600 hover:text-neutral-900"
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export function LocationStep({ form, update, errorOf, touch }) {
  const unknownZip = isZipToCheck(form.zip);
  const cityError = errorOf("city");
  const zipCity = otherCityOfZip(form);

  return (
    <div>
      <StepTitle title="Where's the job?">Start with the ZIP code. We fill in the city.</StepTitle>

      <div className="mt-7 space-y-6">
        <div className="grid items-start gap-6 sm:grid-cols-[160px_1fr] sm:gap-4">
          <TextField
            id="zip"
            label="ZIP code"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            placeholder="94110"
            value={form.zip}
            onChange={(event) => update(zipPatch(event.target.value.replace(/\D/g, "")))}
            onBlur={() => form.zip && touch("zip")}
            error={errorOf("zip")}
          />
          <div>
            <label htmlFor="city" className={LABEL}>
              City
            </label>
            <select
              id="city"
              value={form.city}
              onChange={(event) => update({ city: event.target.value })}
              aria-invalid={cityError ? true : undefined}
              aria-describedby={cityError ? "city-error" : undefined}
              className={`mt-2 h-[50px] ${INPUT} ${inputState(cityError)}`}
            >
              <option value="">Select a city</option>
              {market.cities.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
            <FieldError id="city-error" message={cityError} />
            <p aria-live="polite" className={zipCity ? "mt-2 text-small text-warning" : "sr-only"}>
              {zipCity && `ZIP ${form.zip} is usually in ${zipCity}. Check the ZIP or the city.`}
            </p>
          </div>
        </div>
        <p aria-live="polite" className={unknownZip ? "text-small text-warning" : "sr-only"}>
          {unknownZip && "This ZIP isn't on our list yet. Pick the closest city and we'll check if a pro can go there."}
        </p>

        <TextField
          id="address"
          label={
            <>
              Street address
              <Optional />
            </>
          }
          autoComplete="street-address"
          placeholder="123 Main St"
          value={form.address}
          onChange={(event) => update({ address: event.target.value })}
          hint="The ZIP is enough for a quote. You can leave the address for later."
        />

        <div>
          <label htmlFor="access-notes" className={LABEL}>
            Access notes
            <Optional />
          </label>
          <textarea
            id="access-notes"
            rows={2}
            value={form.accessNotes}
            onChange={(event) => update({ accessNotes: event.target.value })}
            placeholder="Gate, parking, elevator, anything to know before arriving."
            className={`mt-2 py-3 ${INPUT} ${inputState(false)}`}
          />
        </div>
      </div>
    </div>
  );
}

export function TimingStep({ form, update, errorOf, touch }) {
  return (
    <div>
      <StepTitle title="When do you need it?">This helps us find a pro with room in their calendar.</StepTitle>

      <fieldset className="mt-7 space-y-3">
        <legend className="sr-only">Timing</legend>
        {TIMING_OPTIONS.map(({ id, label, desc, Icon }) => {
          const on = form.timing === id;
          return (
            <label
              key={id}
              className={`relative flex min-h-[76px] cursor-pointer items-center gap-4 rounded-lg border p-4 transition-colors duration-fast focus-within:ring-2 focus-within:ring-brand-700 ${
                on ? "border-brand-700 bg-brand-50" : "border-hairline-strong bg-neutral-0 hover:border-brand-700"
              }`}
            >
              <input
                type="radio"
                name="timing"
                checked={on}
                onChange={() => update({ timing: id })}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
              <Icon size={22} className="shrink-0 text-brand-700" aria-hidden="true" />
              <span className="flex-1">
                <span className="block font-bold tracking-[-0.012em]">{label}</span>
                <span className="block text-small text-neutral-600">{desc}</span>
              </span>
              {on && <Check size={20} className="shrink-0 text-brand-700" aria-hidden="true" />}
            </label>
          );
        })}
      </fieldset>
      <FieldError id="timing-error" message={errorOf("timing")} />

      {form.timing === "specific-date" && (
        <TextField
          id="request-date"
          label="Date"
          type="date"
          className="mt-6 max-w-xs"
          min={todayLocalIso()}
          value={form.date}
          onChange={(event) => update({ date: event.target.value })}
          onBlur={() => touch("date")}
          error={errorOf("date")}
        />
      )}
    </div>
  );
}

export function Summary({ rows, goToStep }) {
  return (
    <dl className="divide-y divide-hairline rounded-lg border border-hairline bg-neutral-0 px-4 text-left sm:px-5">
      {rows.map(({ step, label, value }) => (
        <div key={label} className="flex items-start gap-4 py-3">
          <dt className="w-[88px] shrink-0 text-small text-neutral-600">{label}</dt>
          <dd className="min-w-0 flex-1 break-words text-small font-bold">{value}</dd>
          {goToStep && (
            <dd className="-my-2.5 -mr-2">
              <button
                type="button"
                aria-label={`Edit ${label.toLowerCase()}`}
                onClick={() => goToStep(step)}
                className="flex h-[44px] w-[44px] items-center justify-center rounded-md text-brand-700 hover:bg-brand-50"
              >
                <Pencil size={16} aria-hidden="true" />
              </button>
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}

export function ContactStep({ form, update, errorOf, touch, preferredPro, summary, goToStep }) {
  return (
    <div>
      <StepTitle title="Last one. Who is this for?">
        This is a prototype, so nothing you type here is sent.
      </StepTitle>

      <div className="mt-7 grid items-start gap-5 sm:grid-cols-2">
        <TextField
          id="contact-name"
          label="Your name"
          autoComplete="name"
          placeholder="Jane Rivera"
          value={form.name}
          onChange={(event) => update({ name: event.target.value })}
          onBlur={() => form.name && touch("name")}
          error={errorOf("name")}
        />
        <TextField
          id="contact-phone"
          label="Phone number"
          type="tel"
          autoComplete="tel"
          placeholder="(415) 555 0123"
          value={form.phone}
          onChange={(event) => update({ phone: event.target.value })}
          onBlur={() => form.phone && touch("phone")}
          error={errorOf("phone")}
        />
      </div>

      {preferredPro && (
        <div className="mt-7 flex items-center gap-4 rounded-lg border border-hairline-strong bg-neutral-0 p-3.5">
          <Avatar pro={preferredPro} decorative className="h-[52px] w-[52px] text-[18px]" />
          <p className="min-w-0 flex-1 text-small text-neutral-600">
            <b className="block text-body text-neutral-900">You asked for {preferredPro.name}</b>
            We check with them first. If it doesn&apos;t work out, we suggest someone else.
          </p>
          <Button variant="ghost" size="sm" onClick={() => update({ proSlug: "" })}>
            Remove
            <span className="sr-only"> {preferredPro.name}</span>
          </Button>
        </div>
      )}

      <h2 className="mt-9 text-h4">Your request</h2>
      <div className="mt-3">
        <Summary rows={summary} goToStep={goToStep} />
      </div>

      <div className="mt-7 space-y-4">
        <ConsentBox
          id="agree-terms"
          checked={form.agreeTerms}
          onChange={(agreeTerms) => update({ agreeTerms })}
          error={errorOf("agreeTerms")}
        >
          I agree to the <PolicyLink to="/terms">Terms of Service</PolicyLink> and have read the{" "}
          <PolicyLink to="/privacy">Privacy Policy</PolicyLink>. Neatlyfy may call me at the number above about this
          request and share the request details with a pro who may do the job.
        </ConsentBox>
        <ConsentBox id="agree-texts" checked={form.agreeTexts} onChange={(agreeTexts) => update({ agreeTexts })}>
          <b className="text-neutral-900">Optional.</b> Text me updates about this request, by SMS or WhatsApp. Messages
          may be automated and their number varies. Message and data rates may apply. Reply STOP to opt out or HELP for
          help. Texts are not required to use Neatlyfy.
        </ConsentBox>
      </div>
    </div>
  );
}
