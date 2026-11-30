import { copy } from "@/content/copy";
import { baseDisponivel, pesquisa } from "@/content/pesquisa";
import { formatarPercentual } from "@/lib/formatar";
import { NotaBase } from "@/components/ui/NotaBase";
import { Pendente } from "@/components/ui/Pendente";
import { Secao } from "@/components/ui/Secao";

export function Problema() {
  const { problema } = copy;
  return (
    <Secao id="problema" titulo={problema.titulo} fundo="superficie">
      <div className="space-y-5 text-lg">
        {problema.paragrafos.map((paragrafo) => (
          <p key={paragrafo}>{paragrafo}</p>
        ))}
      </div>
      <BlocoDados />
    </Secao>
  );
}

// Os percentuais só aparecem com a base amostral preenchida em pesquisa.ts.
function BlocoDados() {
  const { problema } = copy;
  if (!baseDisponivel("demanda")) {
    return <Pendente detalhe={copy.dev.baseAmostral} />;
  }
  const ids: readonly string[] = problema.dadosIds;
  const dados = ids
    .map((id) => pesquisa.dados.find((dado) => dado.id === id))
    .filter((dado) => dado !== undefined);

  return (
    <div className="border-linha mt-12 border-t pt-10">
      <h3 className="font-titulo text-xl font-medium">{problema.dadosTitulo}</h3>
      <dl className="mt-6 grid gap-8 sm:grid-cols-2">
        {dados.map((dado) => (
          <div key={dado.id} className="flex flex-col-reverse">
            <dt className="text-tinta-suave mt-1">{dado.descricao}</dt>
            <dd className="font-titulo text-ferrugem text-5xl font-medium">
              {formatarPercentual(dado.percentual)}
            </dd>
          </div>
        ))}
      </dl>
      <NotaBase lado="demanda" />
    </div>
  );
}
