// White surface separated by its border; the shadow is only a hint of lift.
export default function Card({ as: Component = "div", className = "", children, ...props }) {
  return (
    <Component
      className={`rounded-lg border border-hairline bg-neutral-0 p-6 shadow-sm ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
