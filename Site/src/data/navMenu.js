import { LayoutDashboard, Crown, LogIn } from "lucide-react";
import { categories } from "./categories.js";
import { cleaningServices } from "./cleaningServices.js";
import { getCategoryIcon } from "../lib/icons";

// Columns of "Upcoming categories". Names and icons come from categories.js, so
// a new category shows up here once its slug is placed in a group.
const UPCOMING_GROUPS = [
  {
    title: "Home & repairs",
    slugs: ["plumbing", "electrical", "hvac", "handyman", "appliance-repair", "roofing", "carpentry"],
  },
  { title: "Outdoor & moving", slugs: ["landscaping", "moving", "painting", "pest-control"] },
  { title: "Home & life", slugs: ["interior-design", "photography", "tutoring", "pet-care"] },
];

export const upcomingCategories = UPCOMING_GROUPS.map(({ title, slugs }) => ({
  title,
  items: slugs
    .map((slug) => categories.find((c) => c.slug === slug && c.status !== "active"))
    .filter(Boolean)
    .map(({ slug, name, icon }) => ({ slug, name, Icon: getCategoryIcon(icon) })),
}));

export const featuredServices = [
  "residential-cleaning",
  "window-cleaning",
  "floor-cleaning",
  "commercial-cleaning",
].map((slug) => cleaningServices.find((s) => s.slug === slug));

export const workspaceLinks = [
  { to: "/pro", label: "Dashboard", description: "Leads, orders and earnings", Icon: LayoutDashboard },
  { to: "/pro/premium", label: "Premium", description: "Priority placement for your profile", Icon: Crown },
  { to: "/login", label: "Sign in", description: "Access your Neatlyfy account", Icon: LogIn },
];

export const mainLinks = [
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];
