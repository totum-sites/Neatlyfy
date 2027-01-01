import PolicyPage from "../components/shared/PolicyPage";
import Seo from "../components/shared/Seo";

// /terms. Covers only the prototype, like /privacy. Before the site takes real
// requests, the full terms (reviewed by an attorney) replace it: see
// TODO_CLIENT_HANDOFF.md. Any change here needs a new CONSENT_VERSION.
const SECTIONS = [
  {
    title: "What this site is",
    items: [
      "Neatlyfy is a prototype. It shows how the service is planned to work, and you can't hire anyone here yet.",
      "The pros, ratings, reviews and prices are samples. They are not real people or real offers.",
    ],
  },
  {
    title: "Requests and applications",
    items: [
      "Nothing you fill in is sent. Finishing a request or an application creates no booking, no contract and no charge.",
      "No one will call, text or email you because of a form on this site, even if you check the boxes that allow it.",
    ],
  },
  {
    title: "Using the site",
    items: [
      "Try it freely. Please don't try to break its security or use it for anything illegal.",
      "The chat is real. Be respectful, and don't share card numbers, passwords or door codes.",
      "Neatlyfy is not an emergency service. If someone is in danger, call 911.",
    ],
  },
];

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms of Service"
        description="The terms for trying the Neatlyfy prototype: nothing is sent, booked or charged."
        path="/terms"
      />
      <PolicyPage
        title="Terms of Service"
        updated="December 31, 2026"
        intro="These terms cover the Neatlyfy prototype, run by Totum."
        sections={SECTIONS}
        closing="Before Neatlyfy takes real requests, full terms will replace this page, and you will be asked to accept them again."
      />
    </>
  );
}
