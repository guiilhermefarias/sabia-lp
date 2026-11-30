import { copy } from "@/content/copy";
import { pesquisa, type Lado } from "@/content/pesquisa";
import { preencher } from "@/lib/formatar";

// Base amostral e data. Acompanha obrigatoriamente todo percentual exibido.
export function NotaBase({ lado }: { lado: Lado }) {
  const n = pesquisa.base[lado];
  if (n === null) return null;
  return (
    <p className="text-tinta-suave mt-4 text-sm">
      {preencher(copy.pesquisa.notaBase, { data: pesquisa.data, n })}
    </p>
  );
}
