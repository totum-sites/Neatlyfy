// Site-wide disclosure that this is a demo. Mounted once in App.jsx, outside
// <Routes>, so it also covers /request and /login, which skip Layout.
// It must stay until the fictional pros and reviews in src/data are gone and
// the forms reach a real backend (see alerta-prova-social.md at the repo root).
export default function PrototypeBanner() {
  return (
    <div
      role="region"
      aria-label="Prototype notice"
      className="border-b border-brand-200 bg-brand-50 px-6 py-2 text-center text-caption text-brand-900"
    >
      <strong className="font-semibold">Prototype · sample data.</strong> Pros, ratings and reviews are fictional. Forms
      don&apos;t send anything.
    </div>
  );
}
