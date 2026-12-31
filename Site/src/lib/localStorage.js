// Thin localStorage wrapper, prefixed `neatlyfy:` so the app never collides
// with other keys on the same origin, and namespaced enough to enumerate
// (`list`) just our own data. Used by the ERP-visual pages (Fase 5) for
// leads, orders, and the one-time seed flag — everything is client-only,
// no backend.
const PREFIX = "neatlyfy:";

// Told about every set() in this tab, so two components can show the same data.
const listeners = new Set();
export function subscribe(notify) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

// The stored text, for change detection. Use get() for the value.
export function getRaw(key) {
  try {
    return window.localStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

function isBrowser() {
  return typeof window !== "undefined" && !!window.localStorage;
}

export function get(key, fallback = null) {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`neatlyfy:localStorage get("${key}") failed`, err);
    return fallback;
  }
}

export function set(key, value) {
  if (!isBrowser()) return false;
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    listeners.forEach((notify) => notify());
    return true;
  } catch (err) {
    console.warn(`neatlyfy:localStorage set("${key}") failed`, err);
    return false;
  }
}

export function remove(key) {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch (err) {
    console.warn(`neatlyfy:localStorage remove("${key}") failed`, err);
  }
}

// Returns the unprefixed keys of every `neatlyfy:*` entry in localStorage.
export function list() {
  if (!isBrowser()) return [];
  return Object.keys(window.localStorage)
    .filter((k) => k.startsWith(PREFIX))
    .map((k) => k.slice(PREFIX.length));
}
