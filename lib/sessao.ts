// Guarda, só nesta aba do navegador, de onde a pessoa veio (UTMs e site de
// origem) e um identificador anônimo da visita. Nada disso é dado pessoal.
// Fica no sessionStorage: some quando a aba fecha.

const CHAVE = "sabia:visita";

export type Visita = {
  sessaoId: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  referrer?: string;
};

export function visita(): Visita {
  try {
    const salva = window.sessionStorage.getItem(CHAVE);
    if (salva) return JSON.parse(salva) as Visita;
    const parametros = new URLSearchParams(window.location.search);
    const nova: Visita = {
      sessaoId: crypto.randomUUID(),
      utmSource: parametros.get("utm_source") ?? undefined,
      utmMedium: parametros.get("utm_medium") ?? undefined,
      utmCampaign: parametros.get("utm_campaign") ?? undefined,
      referrer: document.referrer || undefined,
    };
    window.sessionStorage.setItem(CHAVE, JSON.stringify(nova));
    return nova;
  } catch {
    // Navegador sem sessionStorage: segue sem identificar a visita.
    return { sessaoId: "sem-sessao" };
  }
}
