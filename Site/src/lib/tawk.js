import { toast } from "sonner";

// Tawk.to live chat. TEMPORARY account, replace before client handoff: this
// property belongs to Rael, not to the client, and chats land in his inbox.
// Swap both IDs (property/widget) for the client's own at handoff.
// Tracked in TODO_CLIENT_HANDOFF.md at the repo root.
const EMBED_URL = "https://embed.tawk.to/6a94114679e6f6344bbeafda/1k1966vbi";
const LOAD_TIMEOUT_MS = 20000;

let loading = null;
let busy = false;
let noticeOpen = false;
let noticeAccepted = false;
const listeners = new Set();
const notify = () => listeners.forEach((listener) => listener());

function setBusy(value) {
  busy = value;
  notify();
}

function setNoticeOpen(value) {
  noticeOpen = value;
  notify();
}

// For useSyncExternalStore: whether the widget is loading and the notice is open.
export function subscribeTawk(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
export const isTawkLoading = () => busy;
export const isChatNoticeOpen = () => noticeOpen;
export const closeChatNotice = () => setNoticeOpen(false);

// Nothing is requested from Tawk until the visitor accepts the notice. Our button is the only
// launcher, so the widget is hidden whenever the chat is not open.
function loadTawk() {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      clearTimeout(timer);
      script.remove();
      delete window.Tawk_API;
      reject(new Error("Tawk did not load"));
    };
    const timer = setTimeout(fail, LOAD_TIMEOUT_MS);

    const api = (window.Tawk_API = window.Tawk_API || {});
    window.Tawk_LoadStart = new Date();
    // Bottom-left on phones: on the right it covered primary buttons.
    api.customStyle = {
      visibility: {
        desktop: { position: "br", xOffset: 24, yOffset: 24 },
        mobile: { position: "bl", xOffset: 12, yOffset: 12 },
      },
    };
    api.onLoad = () => {
      clearTimeout(timer);
      api.hideWidget();
      resolve(api);
    };
    api.onChatMinimized = () => api.hideWidget();

    script.async = true;
    script.src = EMBED_URL;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");
    script.onerror = fail;
    document.head.appendChild(script);
  });
}

// What every chat button calls. The first time in a visit it shows the privacy
// notice (ChatNotice.jsx) instead of the chat.
export function openTawkChat() {
  if (noticeAccepted) startTawkChat();
  else setNoticeOpen(true);
}

export async function startTawkChat() {
  noticeAccepted = true;
  setNoticeOpen(false);
  if (busy) return;
  if (!loading) loading = loadTawk();
  setBusy(true);
  try {
    const api = await loading;
    api.showWidget();
    api.maximize();
  } catch {
    loading = null;
    toast.error("Chat is unavailable right now. Please try again later.");
  } finally {
    setBusy(false);
  }
}
