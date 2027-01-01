// First thing Tab reaches on every page. Every <main> has id="main". Focus moves
// by script because a hash navigation would add a history entry without the
// state /request keeps there; the href still works before the script loads.
export default function SkipLink() {
  function skip(event) {
    const main = document.getElementById("main");
    if (!main) return;
    event.preventDefault();
    main.focus();
  }

  return (
    <a
      href="#main"
      onClick={skip}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-modal focus:rounded-md focus:bg-neutral-900 focus:px-5 focus:py-3 focus:text-body focus:font-bold focus:text-neutral-0"
    >
      Skip to content
    </a>
  );
}
