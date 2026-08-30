import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Toaster } from "sonner";
import Layout from "./components/shared/Layout";
import ErrorBoundary from "./components/shared/ErrorBoundary";
import { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from "./lib/seo";

import Home from "./pages/Home";
import Categories from "./pages/Categories";
import CategoryDetail from "./pages/CategoryDetail";
import CategorySoon from "./pages/CategorySoon";
import RequestWizard from "./pages/RequestWizard";
import ProsList from "./pages/ProsList";
import ProProfile from "./pages/ProProfile";
import BecomeAPro from "./pages/BecomeAPro";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Catalog from "./pages/Catalog";
import ProDashboard from "./pages/ProDashboard";
import ProInbox from "./pages/ProInbox";
import ProOrders from "./pages/ProOrders";
import OrderNew from "./pages/OrderNew";
import OrderDetail from "./pages/OrderDetail";
import ProPremium from "./pages/ProPremium";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

// Routes that render their own <Seo> (src/components/shared/Seo.jsx) — the 7
// pages in Fase 6 scope: Home, CategoryDetail, Categories, ProsList, About,
// Contact, ProDashboard.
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
const ROUTES_WITH_OWN_SEO = ["/", "/categories", "/categories/cleaning", "/pros", "/about", "/contact", "/pro"];

function DefaultSeo() {
  const { pathname } = useLocation();
  if (ROUTES_WITH_OWN_SEO.includes(pathname)) return null;

  const title = `${SITE_NAME} — A cleaner home, without the hassle.`;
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
  return (
    <>
      <ScrollToTop />
      <DefaultSeo />

      {/* Global toast host for the ERP pages' create/edit/delete confirmations
          (Fase 5). Mounted once here so any page can just call toast(...). */}
      <Toaster position="top-right" richColors closeButton />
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
          <Route path="/pro" element={<ProDashboard />} />
          <Route path="/pro/leads" element={<ProInbox />} />
          <Route path="/pro/orders" element={<ProOrders />} />
          <Route path="/pro/orders/new" element={<OrderNew />} />
          <Route path="/pro/orders/:id" element={<OrderDetail />} />
          <Route path="/pro/premium" element={<ProPremium />} />
        </Route>
      </Routes>
    </>
  );
}
