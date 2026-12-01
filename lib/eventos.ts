// Ponto único por onde a página avisa que algo aconteceu (clique, passo do
// protótipo). Aqui o evento só é anunciado dentro do navegador: nenhuma
// chamada de rede. A gravação no banco entra na Fase 4, ouvindo "sabia:evento".
export type DadosEvento = Record<string, string | number>;

export function registrarEvento(nome: string, dados: DadosEvento = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("sabia:evento", { detail: { nome, dados } }),
  );
}
