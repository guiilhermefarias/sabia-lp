import { copy } from "@/content/copy";
import { baseDisponivel, pesquisa } from "@/content/pesquisa";
import { formatarPercentual } from "@/lib/formatar";
import { NotaBase } from "@/components/ui/NotaBase";
import { Pendente } from "@/components/ui/Pendente";
import { Secao } from "@/components/ui/Secao";

export function Problema() {
  const { problema } = copy;
  return (
    <Secao id="problema" titulo={problema.titulo} largura="larga">
      <div className="max-w-3xl">
        <p className="text-xl">{problema.abertura}</p>
        <p className="font-titulo text-ferrugem my-10 text-4xl leading-[1.1] font-medium text-balance italic md:text-6xl">
          {problema.destaque}
        </p>
        <div className="space-y-5 text-xl">
          {problema.paragrafos.map((paragrafo) => (
            <p key={paragrafo}>{paragrafo}</p>
          ))}
        </div>
        <p className="font-titulo border-tinta mt-10 border-l-4 pl-5 text-2xl leading-snug font-medium md:text-3xl">
          {problema.fecho}
        </p>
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
    <div className="border-linha mt-16 border-t pt-12">
      <h3 className="font-titulo text-2xl font-medium">{problema.dadosTitulo}</h3>
      <dl className="mt-8 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {dados.map((dado) => (
          <div key={dado.id} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 text-lg">{dado.descricao}</dt>
            <dd className="font-titulo text-ferrugem text-6xl leading-none font-medium md:text-7xl">
              {formatarPercentual(dado.percentual)}
            </dd>
          </div>
        ))}
      </dl>
      <NotaBase lado="demanda" />
    </div>
  );
}
