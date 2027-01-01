import { useEffect, useRef, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import Layout from "./components/shared/Layout";
import ErrorBoundary from "./components/shared/ErrorBoundary";
import PrototypeBanner from "./components/shared/PrototypeBanner";
import ChatButton from "./components/shared/ChatButton";
import ChatNotice from "./components/shared/ChatNotice";
import ChunkErrorBoundary from "./components/shared/ChunkErrorBoundary";
import Seo from "./components/shared/Seo";
import SkipLink from "./components/shared/SkipLink";
import { DEFAULT_TITLE, DEFAULT_DESCRIPTION } from "./lib/seo";
import { normalizePath } from "./lib/routes";
import { areas } from "./data/areas";

// Home stays eagerly imported: it's the landing route, and lazy-loading it
// would add a second round trip before anything paints. Every other page is
// split into its own chunk, fetched when its route is first visited.
import Home from "./pages/Home";

const Categories = lazy(() => import("./pages/Categories"));
const CategoryDetail = lazy(() => import("./pages/CategoryDetail"));
const CleaningArea = lazy(() => import("./pages/CleaningArea"));
const CategorySoon = lazy(() => import("./pages/CategorySoon"));
const RequestWizard = lazy(() => import("./pages/RequestWizard"));
const ProsList = lazy(() => import("./pages/ProsList"));
const ProProfile = lazy(() => import("./pages/ProProfile"));
const BecomeAPro = lazy(() => import("./pages/BecomeAPro"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Catalog = lazy(() => import("./pages/Catalog"));
const ProLayout = lazy(() => import("./components/pro/ProLayout"));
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
  // Not on first load: the HTML is readable before the script runs, and the
  // visitor may already have scrolled.
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Every page renders its own <Seo>, except these ERP screens. Only one Helmet
// may be mounted per route: React 19 does not merge duplicate <meta> tags.
const ROUTES_WITH_DEFAULT_SEO = /^\/pro\/(leads|premium|orders(\/[^/]+)?)$/i;

function DefaultSeo() {
  const path = normalizePath(useLocation().pathname);
  if (!ROUTES_WITH_DEFAULT_SEO.test(path)) return null;
  return <Seo title={DEFAULT_TITLE} description={DEFAULT_DESCRIPTION} path={path} />;
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <>
      <SkipLink />
      <ScrollToTop />
      <DefaultSeo />
      <PrototypeBanner />
      {/* /request and /login have their own chat button; in the pro workspace it
          would cover the data, and the sidebar links to help. */}
      {!/^\/(request|login|pro(\/.*)?)$/.test(normalizePath(pathname)) && <ChatButton />}
      <ChatNotice />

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
              {/* One route per known area, so an unknown one falls through to NotFound. */}
              {areas.map((area) => (
                <Route
                  key={area.slug}
                  path={`/categories/cleaning/${area.slug}`}
                  element={<CleaningArea area={area} />}
                />
              ))}
              <Route path="/categories/:slug" element={<CategorySoon />} />
              <Route path="/pros" element={<ProsList />} />
              <Route path="/pros/:id" element={<ProProfile />} />
              <Route path="/become-a-pro" element={<BecomeAPro />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/catalog/cleaning" element={<Catalog />} />
              <Route path="/client" element={<ClientDashboard />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            {/* Pro workspace: sidebar and top bar instead of navbar and footer. */}
            <Route element={<ProLayout />}>
              <Route path="/pro" element={<ProDashboard />} />
              <Route path="/pro/leads" element={<ProInbox />} />
              <Route path="/pro/orders" element={<ProOrders />} />
              <Route path="/pro/orders/new" element={<OrderNew />} />
              <Route path="/pro/orders/:id" element={<OrderDetail />} />
              <Route path="/pro/premium" element={<ProPremium />} />
            </Route>
          </Routes>
        </Suspense>
      </ChunkErrorBoundary>
    </>
  );
}
