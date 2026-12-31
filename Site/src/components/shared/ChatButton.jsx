import { useSyncExternalStore } from "react";
import { LoaderCircle, MessageCircle } from "lucide-react";
import { openTawkChat, subscribeTawk, isTawkLoading } from "../../lib/tawk";

// Floating chat launcher. z-sticky plus an earlier place in the DOM than the
// navbar keeps it under the mobile menu drawer.
export default function ChatButton() {
  const loading = useSyncExternalStore(subscribeTawk, isTawkLoading, isTawkLoading);
  const Icon = loading ? LoaderCircle : MessageCircle;

  return (
    <button
      type="button"
      onClick={openTawkChat}
      disabled={loading}
      aria-busy={loading}
      aria-label="Open chat"
      className="fixed bottom-3 left-3 z-sticky flex h-12 w-12 items-center justify-center rounded-full bg-brand-700 text-neutral-0 shadow-lg transition-colors duration-fast hover:bg-brand-900 disabled:cursor-wait md:bottom-6 md:h-14 md:w-14 md:left-auto md:right-6"
    >
      <Icon size={24} aria-hidden="true" className={loading ? "animate-spin" : ""} />
    </button>
  );
}
