import { copy } from "@/content/copy";
import { Secao } from "@/components/ui/Secao";

// Os formulários entram na Fase 3. Até lá, cada cartão mostra um aviso.
export function TresCaminhos() {
  const { caminhos } = copy;
  const comuns = [
    { id: "caminho-demanda", ...caminhos.demanda },
    { id: "caminho-mentor", ...caminhos.mentor },
  ];
  return (
    <Secao id="caminhos" titulo={caminhos.titulo} largura="larga">
      <p className="text-tinta-suave -mt-4 mb-10 max-w-2xl text-xl">
        {caminhos.subtitulo}
      </p>
      <div className="grid gap-6 md:grid-cols-3">
        {comuns.map((caminho) => (
          <article
            key={caminho.id}
            id={caminho.id}
            className="border-linha flex scroll-mt-6 flex-col border bg-white p-7"
          >
            <h3 className="font-titulo text-2xl leading-snug font-medium">
              {caminho.titulo}
            </h3>
            <p className="text-tinta-suave mt-3 flex-1 text-lg">{caminho.texto}</p>
            <p className="mt-6 text-sm font-semibold">
              {caminhos.formularioEmBreve}
            </p>
          </article>
        ))}

        {/* O caminho corporativo é a prioridade da medição: destaque próprio. */}
        <article
          id="caminho-empresa"
          className="sobre-escuro bg-petroleo text-fundo border-ambar flex scroll-mt-6 flex-col border-t-4 p-7"
        >
          <p className="text-ambar-claro text-sm font-semibold tracking-widest uppercase">
            {caminhos.empresa.rotulo}
          </p>
          <h3 className="font-titulo mt-2 text-2xl leading-snug font-medium">
            {caminhos.empresa.titulo}
          </h3>
          <p className="mt-3 flex-1 text-lg">{caminhos.empresa.texto}</p>
          <p className="mt-6 text-sm font-semibold">
            {caminhos.formularioEmBreve}
          </p>
        </article>
      </div>
    </Secao>
  );
}
