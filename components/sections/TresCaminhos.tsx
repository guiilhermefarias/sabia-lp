import { copy } from "@/content/copy";
import { Cartao } from "@/components/ui/Cartao";
import { Secao } from "@/components/ui/Secao";

const aviso =
  "mt-6 inline-flex self-start rounded-full px-4 py-2 text-sm font-bold";

// Os formulários entram na Fase 3. Até lá, cada cartão mostra um aviso.
export function TresCaminhos() {
  const { caminhos } = copy;
  const comuns = [
    { id: "caminho-demanda", ...caminhos.demanda },
    { id: "caminho-mentor", ...caminhos.mentor },
  ];
  return (
    <Secao id="caminhos" titulo={caminhos.titulo}>
      <p className="text-tinta-suave -mt-2 mb-10 max-w-2xl text-xl md:-mt-6">
        {caminhos.subtitulo}
      </p>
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
            <p className={`${aviso} bg-superficie`}>{caminhos.formularioEmBreve}</p>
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
          <p className={`${aviso} bg-white/15`}>{caminhos.formularioEmBreve}</p>
        </Cartao>
      </div>
    </Secao>
  );
}
