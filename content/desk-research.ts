// Evidências secundárias.
// Origem: "SabIA, Desk Research v2, Evidências Secundárias, agosto de 2026",
// documento do próprio grupo, com links verificados na fonte primária.
//
// Regras:
// - Não busque dado novo na internet. Se faltar algo, pergunte ao grupo.
// - Hierarquia de confiabilidade (campo "nivel"):
//     1 IBGE e dados oficiais            -> afirmação central
//     2 periódicos revisados por pares   -> afirmação central
//     3 instituições de pesquisa         -> afirmação central
//     4 consultoria de tendências (WGSN) -> só como previsão, dizendo a origem
//     5 compilações de agências/portais  -> só como sinal de mercado, dizendo a origem
// - Nível 4 ou 5 nunca aparece como número grande isolado: entra sempre
//   acompanhado da origem no próprio bloco ou dentro de frase no corpo do texto.

export type Nivel = 1 | 2 | 3 | 4 | 5;

export type Evidencia = {
  nivel: Nivel;
  fonte: string; // crédito exibido na página
  resumo: string;
  numeros?: Record<string, number>;
  ressalva?: string;
  // false: dado de apoio ao projeto, não é exibido na página.
  vaiParaPagina: boolean;
};

export const deskResearch = {
  // O dado mais importante do projeto: base experimental para a distinção
  // entre o factual (IA) e o emocional (humano).
  G1: {
    nivel: 2,
    fonte: "Kirk e Givi, Journal of Business Research, 2025",
    resumo:
      "Sete experimentos pré-registrados demonstraram que comunicações emocionais percebidas como escritas por IA são consideradas menos autênticas, gerando repulsa moral e reduzindo boca a boca e lealdade. O efeito é atenuado para mensagens factuais e forte para mensagens emocionais.",
    numeros: { experimentos: 7 },
    ressalva:
      "O estudo mediu comunicações de marketing, não aconselhamento pedido voluntariamente, então a transferência é plausível mas ainda não foi testada.",
    vaiParaPagina: true,
  },
  E4: {
    nivel: 5,
    fonte: "Harvard Business Review, 2015, via Mentorink",
    resumo:
      "84% dos CEOs creditaram a mentores o fato de terem evitado erros custosos, e 69% relataram tomar decisões mais lucrativas com orientação de um mentor.",
    numeros: { evitaramErros: 84, decisoesLucrativas: 69 },
    vaiParaPagina: true,
  },
  E1: {
    nivel: 5,
    fonte: "UPS Store survey, via U.S. Small Business Administration",
    resumo:
      "70% dos pequenos negócios que receberam mentoria sobreviveram mais de cinco anos, o dobro da taxa dos não mentorados.",
    numeros: { sobreviveram: 70 },
    vaiParaPagina: true,
  },
  E5: {
    nivel: 5,
    fonte: "XERO, 2023, via Mentorink",
    resumo:
      "Um terço dos empreendedores bem-sucedidos contou com mentor ou grupo de apoio, contra 14% dos que fracassaram.",
    numeros: { fracassaram: 14 },
    vaiParaPagina: true,
  },
  E3: {
    nivel: 5,
    fonte: "Compilação, via Forbes",
    resumo:
      "Empreendedores de 60 anos têm 3 vezes mais probabilidade de construir uma startup bem-sucedida que fundadores de 30 anos.",
    numeros: { vezes: 3 },
    vaiParaPagina: false,
  },
  D2: {
    nivel: 3,
    fonte: "kGrid.ai, ChatGPT Voice of Customer Study, n=750, julho de 2025",
    resumo:
      "Aproximadamente 1 em cada 3 usuários de ChatGPT recorre à ferramenta para suporte emocional. Mulheres são 1,6x mais propensas que homens, 42% contra 26%.",
    numeros: { mulheres: 42, homens: 26 },
    vaiParaPagina: false,
  },
  D1: {
    nivel: 2,
    fonte: "Luo, X. et al., JMIR Mental Health, 2025, 12:e77951, n=270 em 29 países",
    resumo:
      "Usuários recorrem à IA para decisões complexas e altamente emocionais, buscando perspectiva externa. Temas relatados incluem términos, luto, conflitos e solidão.",
    vaiParaPagina: false,
  },
  G7: {
    nivel: 5,
    fonte: "Billion Dollar Boy, via compilação Future Center UAE",
    resumo:
      "A preferência do consumidor por conteúdo gerado por IA caiu para 26%, contra 60% três anos antes.",
    numeros: { antes: 60, depois: 26 },
    vaiParaPagina: true,
  },
  G3: {
    nivel: 4,
    fonte: "WGSN, Catwalk Trends 26/27",
    resumo:
      "À medida que imagens geradas por IA inundam os feeds, a perfeição passa a parecer impessoal e até não confiável. A transparência sobre o processo torna-se novo marcador de luxo.",
    vaiParaPagina: false,
  },
  G4: {
    nivel: 4,
    fonte: "WGSN, seminário de tendências, Seul, julho de 2026",
    resumo:
      "À medida que a IA produz resultados perfeitos, consumidores passam a buscar evidência de humanidade. A próxima vantagem competitiva pertencerá a quem combinar tecnologia avançada com valor inequivocamente humano.",
    vaiParaPagina: true,
  },
  // Não vai para a página: é requisito de produto. A barreira digital é
  // usabilidade, então a página e o protótipo precisam ser radicalmente simples.
  C7: {
    nivel: 1,
    fonte: "IBGE, PNAD Contínua TIC 2025",
    resumo:
      "Entre quem não usa internet, 66,5% apontam como motivo principal \"não saber utilizar\". A barreira é usabilidade, não interesse nem custo.",
    numeros: { naoSabeUtilizar: 66.5 },
    vaiParaPagina: false,
  },
} as const satisfies Record<string, Evidencia>;

export type EvidenciaId = keyof typeof deskResearch;

export const ressalvaMentoria =
  "São dados americanos, de contexto empresarial, e vêm de compilações setoriais, não de estudos revisados por pares.";
