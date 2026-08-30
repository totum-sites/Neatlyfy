// System is "almost shadow-free" per design-tokens.json shadow.$description:
// separation comes from the hairline border, shadow is a light accent.
export default function Card({ as: Component = "div", className = "", children, ...props }) {
  return (
    <Component
      className={`rounded-lg border border-neutral-200 bg-neutral-0 p-6 shadow-xs ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
