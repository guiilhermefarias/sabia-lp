// Marca do SabIA: um círculo com o terço de baixo em ferrugem,
// lembrando o peito do sabiá-laranjeira. Decorativo: o nome vem ao lado, em texto.
export function Simbolo({ tamanho = 28 }: { tamanho?: number }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.92 21a14 14 0 0 0 26.16 0Z"
        className="fill-ferrugem"
      />
      <circle
        cx="16"
        cy="16"
        r="14"
        fill="none"
        strokeWidth="2"
        className="stroke-current"
      />
    </svg>
  );
}
