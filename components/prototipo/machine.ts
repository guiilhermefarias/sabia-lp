// Máquina de estados do protótipo: qual lado está aberto e em que tela.
// Fica separada da interface para ser fácil de ler e de testar.

export type Perspectiva = "decide" | "aconselha";

export const totalDeTelas: Record<Perspectiva, number> = {
  decide: 6,
  aconselha: 3,
};

export type Estado = {
  perspectiva: Perspectiva;
  passo: number; // começa em 0
  // Vira true na primeira interação. Usado para medir início e abandono.
  iniciado: boolean;
};

export type Acao =
  | { tipo: "avancar" }
  | { tipo: "voltar" }
  | { tipo: "reiniciar" }
  | { tipo: "irPara"; passo: number }
  | { tipo: "trocarLado"; para: Perspectiva };

export const estadoInicial: Estado = {
  perspectiva: "decide",
  passo: 0,
  iniciado: false,
};

export function reduzir(estado: Estado, acao: Acao): Estado {
  const ultimo = totalDeTelas[estado.perspectiva] - 1;
  switch (acao.tipo) {
    case "avancar":
      return {
        ...estado,
        passo: Math.min(ultimo, estado.passo + 1),
        iniciado: true,
      };
    case "voltar":
      return { ...estado, passo: Math.max(0, estado.passo - 1), iniciado: true };
    case "irPara":
      return {
        ...estado,
        passo: Math.max(0, Math.min(ultimo, acao.passo)),
        iniciado: true,
      };
    case "reiniciar":
      return { ...estado, passo: 0, iniciado: true };
    case "trocarLado":
      if (acao.para === estado.perspectiva) return estado;
      return { perspectiva: acao.para, passo: 0, iniciado: true };
  }
}
