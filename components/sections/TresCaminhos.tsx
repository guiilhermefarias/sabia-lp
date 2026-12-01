import { copy } from "@/content/copy";
import { Botao } from "@/components/ui/Botao";
import { Cartao } from "@/components/ui/Cartao";
import { Secao } from "@/components/ui/Secao";

// Os três caminhos de cadastro. Cada botão leva a um formulário.
export function TresCaminhos() {
  const { caminhos } = copy;
  const comuns = [
    {
      id: "caminho-demanda",
      destino: "/participar/decisao?origem=caminhos",
      ...caminhos.demanda,
    },
    {
      id: "caminho-mentor",
      destino: "/participar/conselheiro?origem=caminhos",
      ...caminhos.mentor,
    },
  ];
  return (
    <Secao
      id="caminhos"
      titulo={caminhos.titulo}
      intro={caminhos.subtitulo}
      centralizado
      comSimbolo
    >
      <div className="grid gap-5 md:grid-cols-3">
        {comuns.map((caminho) => (
          <Cartao
            key={caminho.id}
            id={caminho.id}
            className="flex scroll-mt-24 flex-col"
          >
            <h3 className="text-2xl leading-snug font-extrabold tracking-tight">
              {caminho.titulo}
            </h3>
            <p className="text-tinta-suave mt-3 flex-1 text-lg">{caminho.texto}</p>
            <div className="mt-6 flex flex-col">
              <Botao href={caminho.destino}>{caminho.cta}</Botao>
            </div>
          </Cartao>
        ))}

        {/* O caminho corporativo é a prioridade da medição: destaque próprio. */}
        <Cartao
          id="caminho-empresa"
          variante="escuro"
          className="flex scroll-mt-24 flex-col"
        >
          <p className="text-ambar-claro text-sm font-extrabold tracking-widest uppercase">
            {caminhos.empresa.rotulo}
          </p>
          <h3 className="mt-2 text-2xl leading-snug font-extrabold tracking-tight">
            {caminhos.empresa.titulo}
          </h3>
          <p className="mt-3 flex-1 text-lg">{caminhos.empresa.texto}</p>
          <div className="mt-6 flex flex-col">
            <Botao href="/participar/empresa?origem=caminhos" variante="claro">
              {caminhos.empresa.cta}
            </Botao>
          </div>
        </Cartao>
      </div>
    </Secao>
  );
}
