import { useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Toaster } from "sonner";
import Layout from "./components/shared/Layout";
import ErrorBoundary from "./components/shared/ErrorBoundary";
import PrototypeBanner from "./components/shared/PrototypeBanner";
import ChatButton from "./components/shared/ChatButton";
import ChunkErrorBoundary from "./components/shared/ChunkErrorBoundary";
import { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from "./lib/seo";

// Home stays eagerly imported: it's the landing route, and lazy-loading it
// would add a second round trip before anything paints. Every other page is
// split into its own chunk, fetched when its route is first visited. The
// biggest win is ProDashboard — it pulls in recharts, which was roughly a
// third of the single bundle and is only ever needed on /pro.
import Home from "./pages/Home";

const Categories = lazy(() => import("./pages/Categories"));
const CategoryDetail = lazy(() => import("./pages/CategoryDetail"));
const CategorySoon = lazy(() => import("./pages/CategorySoon"));
const RequestWizard = lazy(() => import("./pages/RequestWizard"));
const ProsList = lazy(() => import("./pages/ProsList"));
const ProProfile = lazy(() => import("./pages/ProProfile"));
const BecomeAPro = lazy(() => import("./pages/BecomeAPro"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Catalog = lazy(() => import("./pages/Catalog"));
const ProDashboard = lazy(() => import("./pages/ProDashboard"));
const ProInbox = lazy(() => import("./pages/ProInbox"));
const ProOrders = lazy(() => import("./pages/ProOrders"));
const OrderNew = lazy(() => import("./pages/OrderNew"));
const OrderDetail = lazy(() => import("./pages/OrderDetail"));
const ProPremium = lazy(() => import("./pages/ProPremium"));
const Login = lazy(() => import("./pages/Login"));
const ClientDashboard = lazy(() => import("./pages/ClientDashboard"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Shown while a route chunk is in flight. Deliberately minimal and neutral:
// on a fast connection it flashes for a few frames, so anything heavier
// (skeletons, spinners) would read as jank rather than progress.
function RouteFallback() {
  return <div className="min-h-[60vh]" aria-busy="true" />;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  // The braces are load-bearing. With a concise arrow body this effect
  // returns whatever window.scrollTo() returns, and React 19 treats ANY
  // non-undefined return as the cleanup function — commitHookEffectListUnmount
  // only checks `!== undefined`, it no longer checks `typeof === "function"`.
  // A native scrollTo returns undefined, so it worked by luck; the moment
  // anything wraps window.scrollTo (browser extension, smooth-scroll
  // polyfill, injected widget) and returns a value, every client-side
  // navigation threw "TypeError: x is not a function" from the commit phase
  // and blanked the whole app until a manual reload.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Routes that render their own <Seo> (src/components/shared/Seo.jsx) — the 7
// pages in Fase 6 scope: Home, CategoryDetail, Categories, ProsList, About,
// Contact, ProDashboard. /login and /client (Sprint 2) also render their own.
//
// Why this list exists at all: react-helmet-async 3.0.0 on React 19 only
// dedupes <title> across multiple simultaneously-mounted <Helmet> instances
// (confirmed empirically — React 19's native head-hoisting keeps just the
// last-rendered <title>, but does NOT dedupe plain <meta> tags sharing the
// same name/property the way classic react-helmet used to). A default
// site-wide <Helmet> that's always mounted, plus a page-level one on top,
// produced two <meta name="description">, two og:title, etc. in the live DOM
// on every one of these 7 pages — exactly the pages this phase most needs to
// be correct — instead of the page's tags cleanly overriding the default's.
// Rendering the default Helmet ONLY on routes that don't already have their
// own guarantees at most one Helmet contributes meta tags per route, so
// there's never a duplicate. The tradeoff: routes outside both this list and
// Fase 6 scope (e.g. /request, /pros/:id, /become-a-pro, /catalog/cleaning,
// the other /pro/* screens) fall back to this default rather than getting
// dedicated copy — acceptable for now per the phase's explicit "pelo menos
// estas 7 páginas" scope; a future phase can either add more <Seo> usages or
// revisit with SSR/prerendering, which sidesteps this limitation entirely.
const ROUTES_WITH_OWN_SEO = [
  "/",
  "/categories",
  "/categories/cleaning",
  "/pros",
  "/about",
  "/contact",
  "/pro",
  "/login",
  "/client",
  "/request",
];

function DefaultSeo() {
  const { pathname } = useLocation();
  if (ROUTES_WITH_OWN_SEO.includes(pathname)) return null;

  const title = `${SITE_NAME}: A cleaner home, without the hassle.`;
  const description =
    "Real cleaners. Fair prices. No pressure. Residential, office and post-construction cleaning in Miami.";

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={DEFAULT_OG_IMAGE} />
      <meta property="og:url" content={SITE_URL} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
    </Helmet>
  );
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollToTop />
      <DefaultSeo />
      <PrototypeBanner />
      {/* /request has its own chat button. */}
      {pathname !== "/request" && <ChatButton />}

      {/* Global toast host for the ERP pages' create/edit/delete confirmations
          (Fase 5). Mounted once here so any page can just call toast(...). */}
      <Toaster position="top-right" richColors closeButton />
      {/* Wraps every lazy() route below (Home is the only eager one). Catches
          a failed chunk fetch — a stale deploy, a CDN cache miss — that
          otherwise left Suspense's empty fallback on screen forever (see
          ChunkErrorBoundary.jsx). Keyed by pathname so navigating to a new
          route always gets a clean boundary. */}
      <ChunkErrorBoundary resetKey={pathname}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            {/* Wizard has no navbar/footer — its own ink panel, per composition-map.md.
              It sits outside Layout, so it needs its own boundary; Layout's doesn't
              cover it. Static resetKey: this route has no params to change. */}
            <Route
              path="/request"
              element={
                <ErrorBoundary resetKey="/request">
                  <RequestWizard />
                </ErrorBoundary>
              }
            />

            {/* Login is a standalone auth-style screen (no navbar/footer,
              demo mode — see Login.jsx), same pattern as /request. */}
            <Route
              path="/login"
              element={
                <ErrorBoundary resetKey="/login">
                  <Login />
                </ErrorBoundary>
              }
            />

            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/categories/cleaning" element={<CategoryDetail />} />
              <Route path="/categories/:slug" element={<CategorySoon />} />
              <Route path="/pros" element={<ProsList />} />
              <Route path="/pros/:id" element={<ProProfile />} />
              <Route path="/become-a-pro" element={<BecomeAPro />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/catalog/cleaning" element={<Catalog />} />
              <Route path="/client" element={<ClientDashboard />} />
              <Route path="/pro" element={<ProDashboard />} />
              <Route path="/pro/leads" element={<ProInbox />} />
              <Route path="/pro/orders" element={<ProOrders />} />
              <Route path="/pro/orders/new" element={<OrderNew />} />
              <Route path="/pro/orders/:id" element={<OrderDetail />} />
              <Route path="/pro/premium" element={<ProPremium />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </ChunkErrorBoundary>
    </>
  );
}
