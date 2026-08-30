import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import Layout from "./components/shared/Layout";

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

export default function App() {
  return (
    <>
      <ScrollToTop />
      {/* Global toast host for the ERP pages' create/edit/delete confirmations
          (Fase 5). Mounted once here so any page can just call toast(...). */}
      <Toaster position="top-right" richColors closeButton />
      <Routes>
        {/* Wizard has no navbar/footer — its own ink panel, per composition-map.md */}
        <Route path="/request" element={<RequestWizard />} />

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
