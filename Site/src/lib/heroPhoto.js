// Media queries and sizes of the home hero.

// Upright phones get their own crop: the photo fills the top of the card there.
export const PORTRAIT_MEDIA = "(max-width: 639px) and (orientation: portrait)";
export const PORTRAIT_SIZES = "100vw";

// Below 1280px the card is taller than the photo's ratio, so object-cover draws
// the photo wider than the screen.
export const HOME_HERO_SIZES = "(max-width: 1279px) 1280px, 100vw";
