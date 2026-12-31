import { forwardRef } from "react";

// spec/design-tokens.json v3: 12px corners, bold label. Near-black green is the
// default, mint (`accent`) is for the one action that matters most and for dark
// surfaces. White on mint is 1.6:1, so its label is always dark.
const VARIANTS = {
  primary: "bg-neutral-900 text-neutral-0 hover:bg-neutral-800",
  accent: "bg-brand-400 text-neutral-900 hover:bg-brand-200",
  outline: "border border-hairline-strong bg-neutral-0 text-neutral-900 hover:bg-neutral-50",
  outline_inverse: "border border-hairline-inverse bg-transparent text-neutral-0 hover:bg-neutral-0/10",
  ghost: "text-neutral-900 hover:bg-neutral-50",
  link: "text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-brand-400 hover:text-brand-700",
  danger: "bg-danger text-neutral-0 hover:opacity-90",
};

const SIZES = {
  sm: "min-h-[44px] px-4 text-small",
  md: "min-h-tap px-5 text-[15px]",
  lg: "min-h-[53px] px-6 text-body",
};

const Button = forwardRef(function Button(
  { as: Component = "button", variant = "primary", size = "md", className = "", type, children, ...props },
  ref
) {
  // An explicit disabled palette instead of opacity: neutral-700 on neutral-200
  // stays readable while reading as "off".
  const base =
    "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-md font-bold tracking-[-0.012em] transition-colors duration-fast disabled:cursor-not-allowed disabled:border-transparent disabled:bg-neutral-200 disabled:text-neutral-700 disabled:hover:bg-neutral-200";
  const variantClasses = VARIANTS[variant] || VARIANTS.primary;
  const sizeClasses = variant === "link" ? "px-0 text-body" : SIZES[size] || SIZES.md;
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
