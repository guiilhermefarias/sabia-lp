// Percentual de pesquisa própria, sempre com uma casa: 87.5 -> "87,5%", 50 -> "50,0%"
export function formatarPercentual(valor: number): string {
  return (
    valor.toLocaleString("pt-BR", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }) + "%"
  );
}

// Percentual inteiro, usado nos dados de terceiros: 84 -> "84%"
export function formatarInteiro(valor: number): string {
  return valor.toLocaleString("pt-BR", { maximumFractionDigits: 0 }) + "%";
}

// Valor em reais, sem centavos: 249 -> "R$ 249"
export function formatarReais(valor: number): string {
  return "R$ " + valor.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
}

// Troca trechos entre chaves pelo valor correspondente.
// preencher("Base: {n}", { n: 24 }) -> "Base: 24"
export function preencher(
  texto: string,
  valores: Record<string, string | number>,
): string {
  return texto.replace(/\{(\w+)\}/g, (trecho, chave: string) =>
    chave in valores ? String(valores[chave]) : trecho,
  );
}

export const emDesenvolvimento = process.env.NODE_ENV === "development";
