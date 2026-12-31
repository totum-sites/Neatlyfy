// Stock photos from Unsplash, stored here so Vite hashes them (long cache).
const files = import.meta.glob("../assets/photos/*.{avif,webp}", { eager: true, query: "?url", import: "default" });

function photo(name, widths, ratio) {
  const set = (format) => widths.map((w) => `${files[`../assets/photos/${name}-${w}.${format}`]} ${w}w`).join(", ");
  const width = widths[widths.length - 1];
  return {
    avif: set("avif"),
    webp: set("webp"),
    src: files[`../assets/photos/${name}-${widths[1]}.webp`],
    width,
    height: Math.round(width / ratio),
  };
}

export const windowPhoto = photo("window", [640, 960, 1280, 1600], 3 / 2);
export const sprayPhoto = photo("spray", [640, 960, 1280, 1600], 3 / 2);
export const bedroomPhoto = photo("bedroom", [400, 800, 1200], 3 / 2);
export const kitchenPhoto = photo("kitchen", [400, 800, 1200], 1200 / 719);
export const bathroomPhoto = photo("bathroom", [400, 800], 3 / 2);
export const officePhoto = photo("office", [400, 800], 3 / 2);

// Everything below was supplied by Totum with the 2026-12 mockups, not from
// Unsplash. Hero and login are illustration only: never show them as a pro.
export const loginPhoto = photo("login", [480, 720, 1080], 3 / 4);
export const heroPhoto = {
  ...photo("hero", [768, 1152, 1536, 1942], 1942 / 809),
  portrait: photo("hero-portrait", [480, 760], 760 / 809),
};

// By cleaning service slug.
export const servicePhotos = {
  "residential-cleaning": photo("service-residential", [320, 619], 1),
  "window-cleaning": photo("service-windows", [320, 619], 1),
  "floor-cleaning": photo("service-floors", [320, 619], 1),
  "commercial-cleaning": photo("service-commercial", [320, 619], 1),
};

// Portraits for the sample pros, by pro slug. The people are fictional like the
// rest of src/data/pros.js: replace them with real, consented photos at launch.
export const proPhotos = Object.fromEntries(
  ["sofia-reyes", "marcus-bell", "ana-ferreira", "devon-walsh"].map((slug) => [
    slug,
    files[`../assets/photos/pro-${slug}.webp`],
  ])
);
