// Ícones de traço simples, desenhados à mão para não depender de biblioteca.
const desenhos = {
  contrato: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
  semGravacao: "M4 4l16 16M9 9v6a3 3 0 0 0 5 2M15 11V6a3 3 0 0 0-5.5-1.5M5 11a7 7 0 0 0 11 5.5M12 18v3",
  olho: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  lixeira: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
  verificado: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.500-7-4.500-7-9V6zM9 12l2 2 4-4",
  estrela: "M12 3l2.700 5.600 6.100.800-4.500 4.300 1.100 6.100L12 16.900 6.600 19.800l1.100-6.100L3.200 9.400l6.100-.800z",
  selo: "M12 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM8.500 13.500L7 22l5-3 5 3-1.500-8.500",
  estudo:
    "M12 6c-2-1.500-5-2-8-1.500v13c3-.500 6 0 8 1.500 2-1.500 5-2 8-1.500v-13c-3-.500-6 0-8 1.500zM12 6v13",
  grafico: "M4 20V10M10 20V4M16 20v-8M22 20H2",
  certo: "M5 12l5 5 9-10",
  errado: "M6 6l12 12M18 6L6 18",
} as const;

export type NomeIcone = keyof typeof desenhos;

type Props = {
  nome: NomeIcone;
  tamanho?: number;
};

// Sempre decorativo: o texto ao lado já diz o que o ícone mostra.
export function Icone({ nome, tamanho = 24 }: Props) {
  return (
    <svg
      aria-hidden="true"
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={desenhos[nome]} />
    </svg>
  );
}

// Ícone dentro de um quadrado arredondado, usado no topo dos cartões.
export function IconeEmCaixa({ nome }: { nome: NomeIcone }) {
  return (
    <span className="bg-petroleo-claro text-petroleo inline-flex h-12 w-12 items-center justify-center rounded-2xl">
      <Icone nome={nome} />
    </span>
  );
}
