import { Component } from "react";
import { Link } from "react-router-dom";
import Container from "./Container";
import Button from "./Button";

// Vite (and most bundlers) throw a distinct error when a route's lazy chunk
// fails to fetch — a stale deploy, a CDN cache miss, a flaky connection right
// after a new build ships new hashed filenames. Unlike a render-time bug,
// the fix is almost always "just fetch the current build," so this is what
// was making links appear dead until the user manually reloaded: Suspense
// has no built-in retry, so a failed chunk fetch just left the fallback (an
// empty div) on screen forever. This boundary retries once automatically via
// a full reload before falling back to an honest error screen. The
// sessionStorage flag (keyed by pathname) stops an infinite reload loop if
// the chunk is genuinely unreachable.
function isChunkLoadError(error) {
  const message = error?.message || "";
  return (
    error?.name === "ChunkLoadError" ||
    /dynamically imported module/i.test(message) ||
    /Loading chunk/i.test(message) ||
    /Importing a module script failed/i.test(message)
  );
}

export default class ChunkErrorBoundary extends Component {
  state = { error: null, prevKey: undefined };

  static getDerivedStateFromError(error) {
    return { error };
  }

  static getDerivedStateFromProps(props, state) {
    if (props.resetKey !== state.prevKey) {
      return { error: null, prevKey: props.resetKey };
    }
    return null;
  }

  componentDidCatch(error) {
    if (typeof window === "undefined" || !isChunkLoadError(error)) return;
    const key = `chunk-reload-${window.location.pathname}`;
    if (!window.sessionStorage.getItem(key)) {
      window.sessionStorage.setItem(key, "1");
      window.location.reload();
    }
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    if (isChunkLoadError(error) && typeof window !== "undefined") {
      const key = `chunk-reload-${window.location.pathname}`;
      if (!window.sessionStorage.getItem(key)) {
        // A reload is already in flight (see componentDidCatch) — render
        // nothing rather than flash an error the user will never really see.
        return null;
      }
    }

    return (
      <Container className="flex min-h-[50vh] flex-col items-center justify-center py-section-lg text-center">
        <p className="text-eyebrow uppercase tracking-widest text-teal-700">Connection hiccup</p>
        <h1 className="mt-3 text-h2 text-neutral-900">This page didn&apos;t load</h1>
        <p className="mt-3 max-w-prose68 text-body text-neutral-700">
          We tried reloading automatically and it still didn&apos;t come through. Check your connection and try
          again.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button as={Link} to="/">
            Go to homepage
          </Button>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Reload page
          </Button>
        </div>
      </Container>
    );
  }
}
