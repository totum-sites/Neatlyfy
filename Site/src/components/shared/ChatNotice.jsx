import { useEffect, useRef, useSyncExternalStore } from "react";
import Button from "./Button";
import { closeChatNotice, isChatNoticeOpen, startTawkChat, subscribeTawk } from "../../lib/tawk";

// Shown once per visit, before anything is requested from tawk.to. Mounted once
// in App.jsx, so it covers every chat button on the site.
export default function ChatNotice() {
  const open = useSyncExternalStore(subscribeTawk, isChatNoticeOpen, () => false);
  const dialogRef = useRef(null);
  const startRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      dialog.showModal();
      startRef.current.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={closeChatNotice}
      aria-labelledby="chat-notice-title"
      aria-describedby="chat-notice-text"
      className="m-auto w-[calc(100%-40px)] max-w-md rounded-lg bg-neutral-0 p-6 text-neutral-900 shadow-lg backdrop:bg-neutral-900/50"
    >
      <h2 id="chat-notice-title" className="text-h4">
        Before you chat
      </h2>
      <p id="chat-notice-text" className="mt-2 text-body text-neutral-700">
        Our chat runs on tawk.to, another company. It receives and stores what you write and technical details about
        your visit, and may use cookies. By choosing Start chat, you agree to this. Please don&apos;t share card numbers,
        passwords or door codes.{" "}
        {/* New tab, so a half-filled request stays open. */}
        <a
          href="/privacy"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-brand-700 underline underline-offset-4"
        >
          Privacy
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
        <Button ref={startRef} onClick={startTawkChat}>
          Start chat
        </Button>
        <Button variant="outline" onClick={closeChatNotice}>
          Not now
        </Button>
      </div>
    </dialog>
  );
}
