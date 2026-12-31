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

export const windowPhoto = {
  ...photo("window", [640, 960, 1280, 1600], 3 / 2),
  portrait: photo("window-portrait", [480, 640, 800, 1080], 4 / 5),
};
export const sprayPhoto = photo("spray", [640, 960, 1280, 1600], 3 / 2);
export const bedroomPhoto = photo("bedroom", [400, 800, 1200], 3 / 2);
export const kitchenPhoto = photo("kitchen", [400, 800, 1200], 1200 / 719);
export const bathroomPhoto = photo("bathroom", [400, 800], 3 / 2);
export const officePhoto = photo("office", [400, 800], 3 / 2);
// Supplied by Totum with the login mockup, not from Unsplash. Illustration only:
// it must never be shown as a specific pro.
export const loginPhoto = photo("login", [480, 720, 1080], 3 / 4);
