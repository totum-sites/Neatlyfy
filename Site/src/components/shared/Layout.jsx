import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ErrorBoundary from "./ErrorBoundary";

// Marketplace pages. /request, /login and /pro/* have their own chrome (App.jsx).
export default function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      {/* Boundary sits inside the chrome so a crashed page keeps the navbar
          and footer: the user can navigate out instead of hitting a dead end. */}
      <main id="main" tabIndex={-1} className="focus:outline-none flex-1">
        <ErrorBoundary resetKey={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
