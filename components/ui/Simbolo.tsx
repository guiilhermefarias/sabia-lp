type Props = {
  tamanho?: number;
  // "claro": corpo em off-white, para usar sobre o verde-petróleo.
  variante?: "padrao" | "claro";
};

// Marca do SabIA: um sabiá reduzido a formas simples.
// Corpo em verde-petróleo, peito e bico em âmbar (o sabiá-laranjeira).
// Decorativo: o nome vem ao lado, em texto.
export function Simbolo({ tamanho = 30, variante = "padrao" }: Props) {
  const corpo = variante === "claro" ? "fill-fundo" : "fill-petroleo";
  const peito = variante === "claro" ? "fill-ambar-claro" : "fill-ambar";
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <defs>
        <clipPath id="sabia-corpo">
          <circle cx="15" cy="17" r="10" />
        </clipPath>
      </defs>
      <path d="M8 22 2 30l10-3Z" className={corpo} />
      <circle cx="15" cy="17" r="10" className={corpo} />
      <circle
        cx="19"
        cy="23"
        r="8"
        clipPath="url(#sabia-corpo)"
        className={peito}
      />
      <path d="M23.5 11.5 31 14l-6.5 2.6Z" className={peito} />
    </svg>
  );
}
