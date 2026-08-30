// Centered content wrapper anchored to the 1200px container token
// (spec/design-tokens.json size.container) with the fluid gutter token.
export default function Container({ as: Component = "div", className = "", children, ...props }) {
  return (
    <Component className={`mx-auto w-full max-w-container px-gutter ${className}`} {...props}>
      {children}
    </Component>
  );
}
