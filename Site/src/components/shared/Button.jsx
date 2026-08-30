import { forwardRef } from "react";

// Variants map to design-tokens.json color.teal scale. `primary` uses
// teal-600 fill (4.77:1 AA with white label) per the token's own note.
const VARIANTS = {
  primary: "bg-teal-600 text-neutral-0 hover:bg-teal-700 active:bg-teal-900",
  outline: "border border-teal-600 text-teal-700 hover:bg-teal-50 active:bg-teal-100",
  outline_inverse: "border border-neutral-0 text-neutral-0 hover:bg-neutral-0/10 active:bg-neutral-0/20",
  ghost: "text-teal-700 hover:bg-teal-50 active:bg-teal-100",
  link: "text-teal-700 underline-offset-4 hover:underline",
  danger: "bg-danger text-neutral-0 hover:opacity-90",
};

// Heights respect size.tapTarget (44px) as the floor for md/lg.
const SIZES = {
  sm: "h-10 px-4 text-small",
  md: "h-tap px-6 text-body",
  lg: "h-12 px-8 text-bodyLarge",
};

const Button = forwardRef(function Button(
  { as: Component = "button", variant = "primary", size = "md", className = "", type, children, ...props },
  ref
) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors duration-fast disabled:cursor-not-allowed disabled:opacity-50";
  const variantClasses = VARIANTS[variant] || VARIANTS.primary;
  const sizeClasses = variant === "link" ? "h-auto px-0 text-body" : SIZES[size] || SIZES.md;
  const resolvedType = Component === "button" ? type || "button" : type;

  return (
    <Component
      ref={ref}
      type={resolvedType}
      className={`${base} ${variantClasses} ${sizeClasses} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
});

export default Button;
