import { copy } from "@/content/copy";
import { Secao } from "@/components/ui/Secao";

// Os formulários entram na Fase 2. Até lá, cada cartão mostra um aviso.
export function TresCaminhos() {
  const { caminhos } = copy;
  return (
    <Secao id="caminhos" titulo={caminhos.titulo} largura="larga" fundo="superficie">
      <p className="text-tinta-suave -mt-4 mb-10 max-w-2xl text-lg">
        {caminhos.subtitulo}
      </p>
      <div className="grid gap-6 md:grid-cols-3">
        <article
          id="caminho-demanda"
          className="border-linha bg-fundo flex scroll-mt-6 flex-col border p-6"
        >
          <h3 className="font-titulo text-2xl leading-snug font-medium">
            {caminhos.demanda.titulo}
          </h3>
          <p className="text-tinta-suave mt-3 flex-1">{caminhos.demanda.texto}</p>
          <p className="mt-6 text-sm font-semibold">{caminhos.formularioEmBreve}</p>
        </article>

        <article
          id="caminho-mentor"
          className="border-linha bg-fundo flex scroll-mt-6 flex-col border p-6"
        >
          <h3 className="font-titulo text-2xl leading-snug font-medium">
            {caminhos.mentor.titulo}
          </h3>
          <p className="text-tinta-suave mt-3 flex-1">{caminhos.mentor.texto}</p>
          <p className="mt-6 text-sm font-semibold">{caminhos.formularioEmBreve}</p>
        </article>

        {/* O caminho corporativo é a prioridade da medição: tem destaque próprio. */}
        <article
          id="caminho-empresa"
          className="sobre-escuro bg-tinta text-fundo flex scroll-mt-6 flex-col p-6"
        >
          <p className="text-sm font-semibold tracking-wide uppercase">
            {caminhos.empresa.rotulo}
          </p>
          <h3 className="font-titulo mt-2 text-2xl leading-snug font-medium">
            {caminhos.empresa.titulo}
          </h3>
          <p className="mt-3 flex-1">{caminhos.empresa.texto}</p>
          <p className="mt-6 text-sm font-semibold">{caminhos.formularioEmBreve}</p>
        </article>
      </div>
    </Secao>
  );
}
