import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Mail, MapPin, Clock, CheckCircle2, Map as MapIcon } from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import Card from "../components/shared/Card";
import Seo from "../components/shared/Seo";
import { market } from "../data/market";

// PLACEHOLDER — Rael fills in the real business WhatsApp number before this
// ships. Digits only after the country code, e.g. wa.me/14155551234. Kept as
// an obviously-fake number (all X's after the "1") so nobody accidentally
// messages a real account, per NEATLYFY-AUTOLOOP-PROMPT.md Fase 4 scope.
const WHATSAPP_NUMBER_TODO = "1XXXXXXXXXX";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER_TODO}`;

// Placeholder inbox — same pattern as the WhatsApp number above: a
// plausible, non-secret address on the product's own domain, not a real
// monitored inbox yet. Rael swaps this for the real one at launch.
const CONTACT_EMAIL = "hello@neatlyfy.com";

const INITIAL_FORM = { name: "", email: "", message: "" };

// /contact. No backend — the form ends in an honest inline confirmation,
// same pattern as BecomeAPro.jsx and RequestWizard.jsx. Nothing is sent
// anywhere. Map: see MAPS_EMBED_TODO block below — decision documented in
// AUTOLOOP_LOG.md Fase 4.
export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const update = (patch) => setForm((f) => ({ ...f, ...patch }));
  const valid = form.name.trim().length > 1 && /\S+@\S+\.\S+/.test(form.email) && form.message.trim().length > 4;

  function handleSubmit(event) {
    event.preventDefault();
    if (!valid) return;
    setSubmitted(true);
  }

  return (
    <div>
      <Seo
        title="Contact Neatlyfy"
        description={`Question about a job, a pro application, or product feedback? Reach the Neatlyfy team in ${market.city}, ${market.state}.`}
        path="/contact"
      />

      <section className="border-b border-hairline bg-neutral-0 py-section-sm">
        <Container>
          <p className="font-mono text-eyebrow uppercase text-neutral-500">Get in touch</p>
          <h1 className="mt-2 text-h2 text-neutral-900">We&apos;d like to hear from you.</h1>
          <p className="mt-2 max-w-prose68 text-body text-neutral-700">
            Question about a job, a pro application, or just feedback on the product? Send it over. We&apos;re a
            small team in {market.city}, {market.state} and read every message.
          </p>
        </Container>
      </section>

      <section className="py-section-md">
        <Container className="grid gap-10 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <Card className="flex flex-col items-start gap-3 py-10 text-left">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  <CheckCircle2 size={28} />
                </div>
                <h2 className="mt-2 text-h3 text-neutral-900">Thanks, {form.name.split(" ")[0]}.</h2>
                <p className="max-w-prose68 text-body text-neutral-700">
                  Your message is noted. We don&apos;t have a live inbox wired up in this preview, so nothing was
                  actually sent, but this is exactly what a visitor would see once it is.
                </p>
                <Button variant="outline" className="mt-2" onClick={() => { setForm(INITIAL_FORM); setSubmitted(false); }}>
                  Send another message
                </Button>
              </Card>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="text-small font-medium text-neutral-700">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(event) => update({ name: event.target.value })}
                    placeholder="Jane Rivera"
                    className="mt-2 h-tap w-full rounded-full border border-hairline-strong bg-neutral-0 px-4 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="text-small font-medium text-neutral-700">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) => update({ email: event.target.value })}
                    placeholder="jane@example.com"
                    className="mt-2 h-tap w-full rounded-full border border-hairline-strong bg-neutral-0 px-4 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="text-small font-medium text-neutral-700">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(event) => update({ message: event.target.value })}
                    placeholder="How can we help?"
                    className="mt-2 w-full rounded-lg border border-hairline-strong bg-neutral-0 p-4 text-body text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <Button type="submit" size="lg" disabled={!valid} className="w-full sm:w-auto">
                  Send message
                </Button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div className="lg:col-span-5">
            <Card className="flex flex-col gap-5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-lg border border-hairline p-4 transition-colors duration-fast hover:border-brand-400 hover:bg-brand-50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <p className="text-body font-semibold text-neutral-900">Chat on WhatsApp</p>
                  <p className="text-small text-neutral-500">Fastest way to reach us</p>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-3 rounded-lg border border-hairline p-4 transition-colors duration-fast hover:border-brand-400 hover:bg-brand-50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-body font-semibold text-neutral-900">{CONTACT_EMAIL}</p>
                  <p className="text-small text-neutral-500">General questions</p>
                </div>
              </a>

              <div className="flex items-center gap-3 border-t border-hairline pt-5">
                <MapPin size={18} className="shrink-0 text-neutral-500" />
                <p className="text-body text-neutral-700">
                  {market.city}, {market.state}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={18} className="shrink-0 text-neutral-500" />
                <p className="text-body text-neutral-700">Mon–Fri, 9am–6pm ET</p>
              </div>
            </Card>

            {/*
              MAPS_EMBED_TODO — Google Maps embed.
              Rael: swap the block below for a real <iframe> once we have a
              Google Maps Embed API key and a confirmed business address.
              Example (do not enable with a placeholder src — it would 404):

              <iframe
                title="Neatlyfy location"
                src="MAPS_EMBED_TODO"
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            */}
            <div className="mt-4 flex h-[220px] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-hairline-strong bg-neutral-50 text-center">
              <MapIcon size={24} className="text-neutral-400" />
              <p className="text-small font-medium text-neutral-600">Map coming soon</p>
              <p className="max-w-[240px] text-caption text-neutral-500">
                We&apos;ll embed our office location here once it&apos;s confirmed.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-hairline py-section-sm">
        <Container className="flex flex-col items-center gap-3 text-center">
          <p className="text-body text-neutral-700">Looking to hire a pro instead of reaching out to us?</p>
          <Button as={Link} to="/request" variant="outline">
            Post a job
          </Button>
        </Container>
      </section>
    </div>
  );
}
