import { useMemo, useSyncExternalStore } from "react";
import { get, getRaw, set, subscribe } from "./localStorage";

const EMPTY = [];

// Live list from localStorage (leads, orders): [list, save]. Saving anywhere
// updates every component that shows it. Browser-only screens, no server value.
export function useStoredList(key) {
  const raw = useSyncExternalStore(subscribe, () => getRaw(key));
  // `raw` stands for the stored value: re-read only when it changes.
  // oxlint-disable-next-line react-hooks/exhaustive-deps
  const list = useMemo(() => get(key, EMPTY), [key, raw]);
  return [list, (next) => set(key, next)];
}
