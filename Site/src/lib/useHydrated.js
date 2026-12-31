import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// False while the build renders the HTML and while React hydrates it, so both
// produce the same markup. True right after, and at once on a client render.
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
