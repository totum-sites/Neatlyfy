import { Link } from "react-router-dom";
import { Sparkles, MessageCircle, Pencil, Star, ClipboardList, Search, Handshake } from "lucide-react";
import Container from "../components/shared/Container";
import Button from "../components/shared/Button";
import Card from "../components/shared/Card";
import Seo from "../components/shared/Seo";
import { placeLabel } from "../data/areas";
import * as storage from "../lib/localStorage";
import { openTawkChat } from "../lib/tawk";

// Two static past projects for the section below. This MVP has no order
// history for customers yet, so these are illustrative only — never shown as
// if they were the visitor's real bookings (CI-01).
// mock: true — replace with real data when backend lands
const PAST_PROJECTS = [
  { id: "past-1", service: "Residential Cleaning", date: "Aug 12, 2026", proName: "Sofia Reyes", rating: 5 },
  { id: "past-2", service: "Window Cleaning", date: "Aug 3, 2026", proName: "Marco Diaz", rating: 4 },
];

const HOW_IT_WORKS = [
  { Icon: ClipboardList, step: "1", title: "Post your project" },
  { Icon: Search, step: "2", title: "We find the right pro" },
  { Icon: Handshake, step: "3", title: "Say yes to the price" },
];

// /client — customer area, Thumbtack "My Projects" style. No backend: reads
// whatever RequestWizard already saved to localStorage (contact + request),
// and shows an honest empty state when there's nothing there yet (CI-01).
export default function ClientDashboard() {
  const contact = storage.get("contact");
  const request = storage.get("request");
  const firstName = contact?.name ? contact.name.split(" ")[0] : "there";
  const serviceLabel = request?.serviceNames?.length
    ? request.serviceNames.join(", ")
    : request?.categoryName || "Cleaning service";
  const locationLabel = [request?.address, placeLabel(request?.city, request?.zip)].filter(Boolean).join(", ");

  return (
    <Container className="py-section-md">
      <Seo
        title="Your projects"
        description="Track your Neatlyfy bookings and request new services."
        path="/client"
        noindex
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-eyebrow uppercase text-brand-700">My projects</p>
          <h1 className="mt-1 text-h2 text-neutral-900">Hi, {firstName}</h1>
        </div>
        <Link to="/" className="inline-flex min-h-[44px] items-center text-small font-semibold text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-brand-400 hover:text-brand-700">
          Sign out
        </Link>
      </div>

      {request ? (
        <Card className="mt-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex w-fit items-center rounded-full bg-warning/10 px-3 py-1 text-caption font-semibold text-warning">
              Sample request
            </span>
            <span className="text-small text-neutral-500">Prototype: not sent to any pro</span>
          </div>
          <div>
            <h2 className="text-h4 text-neutral-900">{serviceLabel}</h2>
            <p className="mt-1 text-small text-neutral-600">
              {locationLabel || "Location not set"}
              {request.timingLabel ? ` · ${request.timingLabel}` : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={openTawkChat}>
              <MessageCircle size={16} />
              Message a specialist
            </Button>
            <Button as={Link} to="/request?edit=1" variant="outline">
              <Pencil size={16} />
              Edit request
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="mt-8 flex flex-col items-start gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-50 text-brand-700">
            <Sparkles size={22} />
          </div>
          <h2 className="text-h4 text-neutral-900">No projects yet</h2>
          <p className="text-body text-neutral-700">Tell us the job and we&apos;ll match you with the right pro.</p>
          <Button as={Link} to="/request">
            Post a project
          </Button>
        </Card>
      )}

      <section className="mt-10">
        <h2 className="text-h4 text-neutral-900">Past projects</h2>
        {/* mock: true — replace with real data when backend lands */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {PAST_PROJECTS.map((project) => (
            <Card key={project.id} className="flex flex-col gap-2">
              <p className="text-body font-semibold text-neutral-900">{project.service}</p>
              <p className="text-small text-neutral-600">
                {project.date} · {project.proName}
              </p>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < project.rating ? "fill-star text-star" : "text-neutral-300"}
                  />
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-lg border border-hairline bg-neutral-50 p-6">
        <h2 className="text-h4 text-neutral-900">How it works</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-3">
          {HOW_IT_WORKS.map(({ Icon, step, title }) => (
            <div key={step} className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <Icon size={18} />
              </div>
              <p className="text-small font-medium text-neutral-900">{title}</p>
            </div>
          ))}
        </div>
        <Link
          to="/about"
          className="mt-4 inline-flex min-h-[44px] items-center gap-1 text-small font-semibold text-neutral-900 hover:text-brand-700 hover:underline"
        >
          Learn more
        </Link>
      </section>
    </Container>
  );
}
