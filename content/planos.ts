// Valores exibidos na seção "Quanto custa".
//
// Decisão do Guilherme (30/11/2026): a página mostra os valores de forma
// objetiva, como um produto real, para medir se o preço é aceito.
// Nada é cobrado: o cadastro só registra o interesse.
//
// Regras:
// - Só entram aqui valores confirmados pelo grupo. Nunca estime.
// - Onde houver null com PENDENTE, a página mostra texto no lugar do número.

export const precos = {
  // Faixa modelada para a sessão de 40 minutos, em reais.
  sessaoMinimo: 249,
  sessaoMaximo: 299,
  // Sessão com conselheiro de alta liderança: o grupo só definiu que é
  // "uma faixa mais alta". Por isso a página diz "Acima de" o teto da sessão.
  altaLideranca: null as number | null, // PENDENTE: confirmar com o grupo
  // Repasse ao conselheiro, em percentual do valor da sessão (briefing).
  repasseMinimo: 73,
  repasseMaximo: 80,
  // Empresas: ainda não há produto nem preço corporativo.
  empresas: null as number | null, // PENDENTE: confirmar com o grupo
} as const;
