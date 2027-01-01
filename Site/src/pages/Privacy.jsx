import PolicyPage from "../components/shared/PolicyPage";
import Seo from "../components/shared/Seo";

// /privacy. Describes only what this prototype does today. Before the site takes
// real requests, the full policy (reviewed by an attorney) replaces it: see
// TODO_CLIENT_HANDOFF.md. Any new form, pixel or tool also has to show up here,
// and any change needs a new CONSENT_VERSION.
const SECTIONS = [
  {
    title: "Forms",
    items: [
      "Forms on this site don't send anything. No one receives your request, application, email or message.",
      "When you fill in a service request, your answers are saved in your own browser, so you don't lose them. While you type, they last until you close the tab.",
      "If you finish the request, your name, phone number, address and answers stay in your browser until you erase them. So do the boxes you checked, with the date.",
      "Photos are never uploaded. Only the file names are kept, in your own browser.",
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
      "Cloudflare, which delivers and protects the site, also counts visits and measures how fast pages load (Cloudflare Web Analytics).",
      "We don't use advertising pixels, and we don't sell personal information.",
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
      <PolicyPage
        title="Privacy"
        updated="December 31, 2026"
        intro="Neatlyfy is a prototype run by Totum. You can't hire anyone here yet. This page explains what happens to your information while you try it."
        sections={SECTIONS}
        closing="Before Neatlyfy takes real requests, a full privacy policy will replace this page."
      />
    </>
  );
}
