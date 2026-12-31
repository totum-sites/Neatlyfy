import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ErrorBoundary from "./ErrorBoundary";
import { normalizePath } from "../../lib/routes";

// Routes whose hero sits directly under a floating/transparent navbar
// (composition-map.md: "Navbar/transparent"). /request opts out of Layout
// entirely in App.jsx — the wizard has its own ink panel, no navbar/footer.
const TRANSPARENT_ROUTES = ["/become-a-pro"];

export default function Layout() {
  const { pathname } = useLocation();
  const transparent = TRANSPARENT_ROUTES.includes(normalizePath(pathname));

  return (
    // `relative` anchors the transparent (absolute) navbar here, so it sits
    // below PrototypeBanner instead of on top of it.
    <div className="relative flex min-h-screen flex-col">
      <Navbar transparent={transparent} />
      {/* Boundary sits inside the chrome so a crashed page keeps the navbar
          and footer — the user can navigate out instead of hitting a dead end. */}
      <main className="flex-1">
        <ErrorBoundary resetKey={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
