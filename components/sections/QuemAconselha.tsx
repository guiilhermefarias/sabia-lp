import { copy } from "@/content/copy";
import { baseDisponivel, pesquisa } from "@/content/pesquisa";
import { formatarPercentual, preencher } from "@/lib/formatar";
import { NotaBase } from "@/components/ui/NotaBase";
import { Pendente } from "@/components/ui/Pendente";
import { Secao } from "@/components/ui/Secao";

export function QuemAconselha() {
  const { quemAconselha } = copy;
  const dado = pesquisa.dados.find(
    (item) => item.id === "procurado-informalmente",
  );
  return (
    <Secao id="quem-aconselha" titulo={quemAconselha.titulo} fundo="superficie">
      <div className="space-y-5 text-lg">
        {quemAconselha.paragrafos.map((paragrafo) => (
          <p key={paragrafo}>{paragrafo}</p>
        ))}
        {dado && baseDisponivel("oferta") ? (
          <p>
            {preencher(quemAconselha.paragrafoPesquisa, {
              percentual: formatarPercentual(dado.percentual),
            })}
          </p>
        ) : (
          <Pendente detalhe={copy.dev.baseAmostral} />
        )}
      </div>
      <NotaBase lado="oferta" />
    </Secao>
  );
}
