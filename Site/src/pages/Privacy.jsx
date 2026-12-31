import { Link } from "react-router-dom";
import Container from "../components/shared/Container";
import Seo from "../components/shared/Seo";

// /privacy. Describes only what this prototype does today. Before the site takes
// real requests, the full policy (reviewed by an attorney) replaces it: see
// TODO_CLIENT_HANDOFF.md. Any new form, pixel or tool also has to show up here.
const SECTIONS = [
  {
    title: "Forms",
    items: [
      "Forms on this site don't send anything. No one receives your request, application, email or message.",
      "When you fill in a service request, your answers are saved in your own browser, so you don't lose them. While you type, they last until you close the tab.",
      "If you finish the request, your name, phone number, address and answers stay in your browser until you erase them.",
      "Photos are never uploaded. Only the file names are listed on your screen.",
    ],
  },
  {
    title: "Chat",
    items: [
      "The chat is real. It is run by an outside company, tawk.to, and loads only after you choose to start it.",
      "Your messages are stored by tawk.to and read by our team. It also records technical details, such as your IP address, browser and the page you are on, and may use cookies.",
      "Please don't share card numbers, passwords or door codes in the chat.",
    ],
  },
  {
    title: "Visits",
    items: [
      "The companies that host and protect the site process standard connection details, such as your IP address, browser and the pages you open.",
      "We don't use advertising pixels or analytics tools, and we don't sell personal information.",
    ],
  },
  {
    title: "Erase your information",
    items: [
      "To erase what is saved in your browser, clear the data for this site in your browser settings.",
      "To have a chat conversation deleted, ask in the chat. Tell us the date and the name you used so we can find it.",
    ],
  },
];

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy"
        description="What the Neatlyfy prototype saves in your browser, how the chat works, and how to erase your information."
        path="/privacy"
      />
      <Container narrow="max-w-3xl" className="py-section-sm">
        <h1 className="text-h2 text-neutral-900">Privacy</h1>
        <p className="mt-2 text-small text-neutral-600">Last updated December 31, 2026</p>
        <p className="mt-5 text-bodyLarge text-neutral-700">
          Neatlyfy is a prototype run by Totum. You can&apos;t hire anyone here yet. This page explains what happens to
          your information while you try it.
        </p>

        {SECTIONS.map(({ title, items }) => (
          <section key={title} className="mt-9">
            <h2 className="text-h4 text-neutral-900">{title}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-body text-neutral-700 marker:text-brand-600">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}

        <p className="mt-9 border-t border-hairline pt-6 text-body text-neutral-700">
          Before Neatlyfy takes real requests, a full privacy policy will replace this page.{" "}
          <Link to="/" className="font-semibold text-brand-700 underline underline-offset-4">
            Back to home
          </Link>
        </p>
      </Container>
    </>
  );
}
