// Sistema v2: a profundidade e movida a BORDA, nao a sombra. A hairline a 5%
// de opacidade e o mecanismo primario de separacao — card branco sobre pagina
// branca, separado so pelo contorno. A sombra e um sussurro (3% de preto,
// 4px de blur) que da o minimo de lift sem quebrar a sensacao de papel.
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
