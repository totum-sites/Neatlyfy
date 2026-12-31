// Media queries and sizes of the home hero. vite.config.js preloads the hero with
// these same values, so they must stay equal to the <picture> or it downloads twice.

// Upright phones get a 4:5 centre crop: object-cover would cut the sides anyway.
export const PORTRAIT_MEDIA = "(max-width: 639px) and (orientation: portrait)";
export const LANDSCAPE_MEDIA = "(min-width: 640px), (orientation: landscape)";

export const PORTRAIT_SIZES = "100vw";
// On upright tablets object-cover draws the photo wider than the screen.
export const HOME_HERO_SIZES = "(orientation: portrait) 160vw, 100vw";
