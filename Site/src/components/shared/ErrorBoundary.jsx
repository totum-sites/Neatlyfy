import { Component } from "react";
import { Link } from "react-router-dom";
import Container from "./Container";
import Button from "./Button";

// Catches render-time errors in the route subtree so a single broken page
// degrades to a readable message instead of a blank white screen (React
// unmounts the whole tree on an uncaught render error).
//
// `resetKey` is the current pathname: without it the boundary would latch —
// once tripped it stays tripped, so navigating away from the broken route
// would keep showing the fallback forever. Changing the key clears the error
// and lets the new route render normally.
//
// Error boundaries have to be class components; there is no hook equivalent.
export default class ErrorBoundary extends Component {
  state = { error: null, prevKey: undefined };

  static getDerivedStateFromError(error) {
    return { error };
  }

  static getDerivedStateFromProps(props, state) {
    // Runs before every render. A changed key means we navigated, so drop any
    // error from the previous route; an unchanged key leaves state untouched,
    // which is what keeps the fallback on screen for the route that broke.
    if (props.resetKey !== state.prevKey) {
      return { error: null, prevKey: props.resetKey };
    }
    return null;
  }

  componentDidCatch(error, info) {
    // No error-reporting service is wired up yet; the console is the only
    // place this surfaces, and losing the stack entirely would make a
    // production crash undiagnosable.
    console.error("Unhandled render error", error, info?.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <Container className="flex min-h-[50vh] flex-col items-center justify-center py-section-lg text-center">
        <p className="text-eyebrow uppercase tracking-widest text-teal-700">Something broke</p>
        <h1 className="mt-3 text-h2 text-neutral-900">This page didn&apos;t load</h1>
        <p className="mt-3 max-w-prose68 text-body text-neutral-700">
          Sorry — something went wrong on our side rendering this page. Nothing you
          did caused it, and your saved work isn&apos;t affected.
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
