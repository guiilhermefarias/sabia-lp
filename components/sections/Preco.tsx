import { copy } from "@/content/copy";
import { valoresCopy } from "@/lib/dados";
import { preencher } from "@/lib/formatar";
import { Botao } from "@/components/ui/Botao";
import { Cartao } from "@/components/ui/Cartao";
import { Icone, IconeEmCaixa } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";

// Os valores vêm de content/planos.ts. Nada é cobrado: o botão leva ao cadastro.
export function Preco() {
  const { preco } = copy;
  return (
    <Secao
      id="preco"
      titulo={preco.titulo}
      intro={preco.intro}
      fundo="superficie"
      centralizado
    >
      <ul className="grid items-stretch gap-5 lg:grid-cols-3">
        {preco.planos.map((plano) => {
          const destaque = plano.etiqueta !== null;
          return (
            <li key={plano.id} data-plano={plano.id}>
              <Cartao
                variante={destaque ? "escuro" : "claro"}
                className="flex h-full flex-col"
              >
                <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-extrabold tracking-tight">
                    {plano.nome}
                  </h3>
                  {plano.etiqueta ? (
                    <span className="bg-ambar-claro text-tinta rounded-full px-3 py-1 text-xs font-extrabold">
                      {plano.etiqueta}
                    </span>
                  ) : null}
                </div>
                <p
                  className={`mt-6 text-[1.75rem] leading-none sm:text-4xl font-extrabold tracking-tight ${
                    destaque ? "text-ambar-claro" : "text-petroleo"
                  }`}
                >
                  {preencher(plano.preco, valoresCopy)}
                </p>
                <p className={`mt-2 font-semibold ${destaque ? "" : "text-tinta-suave"}`}>
                  {plano.unidade}
                </p>
                <p className="mt-5">{plano.descricao}</p>
                <ul
                  className={`mt-5 flex-1 space-y-3 border-t pt-5 ${
                    destaque ? "border-white/20" : "border-linha"
                  }`}
                >
                  {plano.itens.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                          destaque
                            ? "bg-ambar-claro text-tinta"
                            : "bg-petroleo-claro text-petroleo"
                        }`}
                      >
                        <Icone nome="certo" tamanho={14} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-col">
                  <Botao
                    href={plano.destino}
                    variante={destaque ? "claro" : "contorno"}
                  >
                    {plano.cta}
                  </Botao>
                </div>
              </Cartao>
            </li>
          );
        })}
      </ul>
      <Cartao className="mt-5 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <IconeEmCaixa nome="verificado" />
        <div>
          <h3 className="text-xl font-extrabold tracking-tight">
            {preco.garantia.titulo}
          </h3>
          <p className="text-tinta-suave mt-1">{preco.garantia.texto}</p>
        </div>
      </Cartao>
      <p className="text-tinta-suave mt-8 text-center text-[0.95rem] font-medium">
        {preco.nota}
      </p>
    </Secao>
  );
}
