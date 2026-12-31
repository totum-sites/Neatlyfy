// Centered content column. `narrow` takes a max-width class for text pages: it
// replaces the default instead of competing with it in the generated CSS.
export default function Container({ as: Component = "div", narrow, className = "", children, ...props }) {
  const width = narrow ? `${narrow} px-5` : "max-w-container px-gutter";
  return (
    <Component className={`mx-auto w-full ${width} ${className}`} {...props}>
      {children}
    </Component>
  );
}
