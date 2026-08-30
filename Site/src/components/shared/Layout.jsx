import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

// Routes whose hero sits directly under a floating/transparent navbar
// (composition-map.md: "Navbar/transparent"). /request opts out of Layout
// entirely in App.jsx — the wizard has its own ink panel, no navbar/footer.
const TRANSPARENT_ROUTES = ["/become-a-pro"];

export default function Layout() {
  const { pathname } = useLocation();
  const transparent = TRANSPARENT_ROUTES.includes(pathname);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar transparent={transparent} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
