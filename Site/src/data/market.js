// Mirrors spec/seed-data.json `market` — the single source for the city
// Neatlyfy currently serves and its neighborhood list. Shared by
// RequestWizard.jsx (customer address) and BecomeAPro.jsx (pro service
// area) so both forms offer the same set instead of drifting apart.
export const market = {
  city: "Miami",
  state: "FL",
  neighborhoods: ["Coral Gables", "Coconut Grove", "Little Havana", "Hialeah", "Kendall", "Brickell", "Wynwood"],
  quoteCap: 5,
};
