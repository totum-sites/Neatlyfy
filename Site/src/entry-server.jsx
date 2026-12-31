// Used only by the build (scripts/prerender.js). Never shipped to the browser.
import { StrictMode } from "react";
import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import Seo from "./components/shared/Seo";
import { DEFAULT_TITLE, DEFAULT_DESCRIPTION } from "./lib/seo";

export { PUBLIC_ROUTES } from "./lib/routes";

async function toHtml(element) {
  const errors = [];
  const { prelude } = await prerender(element, {
    onError: (error) => {
      errors.push(error);
    },
    // Large sections would otherwise be sent hidden and revealed by a script.
    progressiveChunkSize: Infinity,
  });
  const html = await new Response(prelude).text();
  // An error inside Suspense does not reject, it only leaves the fallback in the HTML.
  if (errors.length) throw errors[0];
  return html;
}

// Same tree as src/main.jsx, so the client can hydrate it.
export function renderPage(path) {
  return toHtml(
    <StrictMode>
      <HelmetProvider>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>
  );
}

// Link preview tags for the screens that are not prerendered.
export function renderShellHead() {
  return toHtml(<Seo title={DEFAULT_TITLE} description={DEFAULT_DESCRIPTION} />);
}
