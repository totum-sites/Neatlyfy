import { forwardRef } from "react";

// Sistema v2 (spec/design-tokens.json). O pill completo e a forma-assinatura:
// TODO botao usa radius full, sem excecao. O primario e o quase-preto da marca,
// nao o verde — o verde de #18E299 mede 1.70:1 sobre branco e so funciona como
// FUNDO de rotulo escuro, papel que a variante `accent` cobre.
const VARIANTS = {
  // Primario near-black. Hover/active descem pela escala neutra em vez de usar
  // opacity: opacity apagaria junto o rotulo branco, e o contraste do rotulo e
  // a coisa que menos pode variar num botao.
  primary: "bg-neutral-900 text-neutral-0 shadow-xs hover:bg-neutral-800 active:bg-neutral-700",
  // Secundario/ghost do sistema: fundo branco, rotulo quase-preto, borda a 8%.
  outline: "border border-hairline-strong bg-neutral-0 text-neutral-900 hover:bg-neutral-50 active:bg-neutral-100",
  outline_inverse:
    "border border-hairline-inverse bg-transparent text-neutral-0 hover:bg-neutral-0/10 active:bg-neutral-0/20",
  ghost: "text-neutral-900 hover:bg-neutral-50 active:bg-neutral-100",
  // Rotulo escuro sobre o verde assinatura: 11.46:1. O inverso (branco sobre
  // verde) mede 1.70:1 e e proibido pelo token color.text.onGreen.
  accent: "bg-brand-400 text-neutral-900 shadow-xs hover:bg-brand-600 active:bg-brand-700 active:text-neutral-0",
  link: "text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-brand-400 hover:text-brand-700",
  danger: "bg-danger text-neutral-0 shadow-xs hover:opacity-90",
};

// Alturas respeitam size.tapTarget (44px) como piso em md/lg.
const SIZES = {
  sm: "h-10 px-4 text-small",
  md: "h-tap px-6 text-body",
  lg: "h-12 px-8 text-bodyLarge",
};

const Button = forwardRef(function Button(
  { as: Component = "button", variant = "primary", size = "md", className = "", type, children, ...props },
  ref
) {
  // `disabled:opacity-50` halved the whole button against the page, which
  // measured 1.49:1 between label and fill — an unreadable smear rather than a
  // button that reads as "off". An explicit disabled palette keeps it obviously
  // inactive while staying legible: neutral-700 on neutral-200 is 10.03:1.
  //
  // font-medium, nao semibold: o sistema define peso 500 para rotulo de botao
  // (400 ler, 500 interagir, 600 anunciar) e nao tem bold 700.
  //
  // A sombra mora nas variantes solidas, nao aqui. Se `shadow-xs` estivesse no
  // base, `link` precisaria de `shadow-none` para anular — e entre duas
  // utilities de box-shadow quem vence e a ordem do CSS gerado, nao a ordem no
  // atributo class. Sem conflito, sem surpresa.
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-fast disabled:cursor-not-allowed disabled:border-transparent disabled:bg-neutral-200 disabled:text-neutral-700 disabled:hover:bg-neutral-200";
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
