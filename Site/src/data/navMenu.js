import { LayoutDashboard, UserPlus, Star, KeyRound } from "lucide-react";
import { categories } from "./categories";
import { getCategoryIcon } from "../lib/icons";

// Groups the 16 categories into mega-menu columns. Derived from categories.js
// rather than re-listing them, so adding a category there shows up here as long
// as its slug is placed in a group below (an ungrouped slug is dropped rather
// than silently rendered in the wrong column).
const CATEGORY_GROUPS = [
  { title: "Live now", slugs: ["cleaning"] },
  {
    title: "Home & repairs",
    slugs: ["plumbing", "electrical", "hvac", "handyman", "appliance-repair", "roofing", "carpentry"],
  },
  { title: "Outdoor & moving", slugs: ["landscaping", "moving", "painting", "pest-control"] },
  { title: "Home & life", slugs: ["interior-design", "photography", "tutoring", "pet-care"] },
];

// No invented copy (CI-01): the one live category states what it actually has,
// everything else says exactly what it is.
function describe(category) {
  return category.status === "active" ? "14 services, live in Miami" : "Coming soon";
}

const categorySubMenus = CATEGORY_GROUPS.map((group) => ({
  title: group.title,
  items: group.slugs
    .map((slug) => categories.find((c) => c.slug === slug))
    .filter(Boolean)
    .map((category) => ({
      label: category.name,
      description: describe(category),
      icon: getCategoryIcon(category.icon),
      link: `/categories/${category.slug}`,
    })),
}));

export const NAV_ITEMS = [
  {
    id: 1,
    label: "Categories",
    link: "/categories",
    subMenus: categorySubMenus,
  },
  {
    id: 2,
    label: "For pros",
    subMenus: [
      {
        title: "Your workspace",
        items: [
          {
            label: "Dashboard",
            description: "Leads, orders and earnings",
            icon: LayoutDashboard,
            link: "/pro",
          },
          {
            label: "Premium",
            description: "Priority placement for your profile",
            icon: Star,
            link: "/pro/premium",
          },
        ],
      },
      {
        title: "Get started",
        items: [
          {
            label: "Become a pro",
            description: "Set your trades and service area",
            icon: UserPlus,
            link: "/become-a-pro",
          },
          {
            label: "Sign in",
            description: "Access your Neatlyfy account",
            icon: KeyRound,
            link: "/login",
          },
        ],
      },
    ],
  },
  { id: 3, label: "About", link: "/about" },
  { id: 4, label: "Contact", link: "/contact" },
];

// Flattened for the mobile drawer, which shows grouped links instead of a
// hover mega-menu (there is no hover on touch).
export const MOBILE_NAV_SECTIONS = [
  {
    title: null,
    items: [
      { label: "Categories", link: "/categories" },
      { label: "About", link: "/about" },
      { label: "Contact", link: "/contact" },
    ],
  },
  {
    title: "For pros",
    items: [
      { label: "Dashboard", link: "/pro", badge: "Pro" },
      { label: "Premium", link: "/pro/premium" },
      { label: "Become a pro", link: "/become-a-pro" },
    ],
  },
];
