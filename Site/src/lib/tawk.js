// Opens the Tawk.to chat widget loaded async in index.html. Guarded because
// the widget script can still be mid-fetch when a page mounts — calling
// toggle() before Tawk_API exists would throw.
export function openTawkChat() {
  if (typeof window !== "undefined" && typeof window.Tawk_API?.toggle === "function") {
    window.Tawk_API.toggle();
  }
}
